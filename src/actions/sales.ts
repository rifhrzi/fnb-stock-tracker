'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

interface CartItem {
    id: number
    name: string
    price: number
    quantity: number
}

export async function registerSale(menuItemId: number, quantity: number = 1) {
    // Get recipes for the menu item
    const recipes = await prisma.recipe.findMany({
        where: { menuItemId },
        include: { ingredient: true }
    })

    if (recipes.length === 0) {
        return { success: true, message: "Sold (No ingredients linked)" }
    }

    // Transaction to update all ingredients
    try {
        await prisma.$transaction(
            recipes.map((recipe: any) =>
                prisma.ingredient.update({
                    where: { id: recipe.ingredientId },
                    data: {
                        currentStock: {
                            decrement: recipe.quantity * quantity
                        }
                    }
                })
            )
        )
        revalidatePath('/dashboard/inventory')
        revalidatePath('/dashboard')
        return { success: true, message: "Sale registered, stock updated" }
    } catch (error) {
        console.error("Failed to update stock", error)
        return { success: false, message: "Failed to update stock" }
    }
}

export async function processCheckout(items: CartItem[], subtotal: number, tax: number, total: number) {
    try {
        // Create sale record with items in a transaction
        const sale = await prisma.$transaction(async (tx) => {
            // Create the sale
            const newSale = await tx.sale.create({
                data: {
                    subtotal,
                    tax,
                    total,
                    items: {
                        create: items.map(item => ({
                            menuItemId: item.id,
                            name: item.name,
                            price: item.price,
                            quantity: item.quantity,
                            subtotal: item.price * item.quantity
                        }))
                    }
                }
            })

            // Update stock for each item
            for (const item of items) {
                const recipes = await tx.recipe.findMany({
                    where: { menuItemId: item.id }
                })

                for (const recipe of recipes) {
                    await tx.ingredient.update({
                        where: { id: recipe.ingredientId },
                        data: {
                            currentStock: {
                                decrement: recipe.quantity * item.quantity
                            }
                        }
                    })
                }
            }

            return newSale
        })

        revalidatePath('/dashboard/inventory')
        revalidatePath('/dashboard')
        revalidatePath('/dashboard/sales')
        revalidatePath('/dashboard/reports')

        return { success: true, message: "Sale completed", saleId: sale.id }
    } catch (error) {
        console.error("Failed to process checkout", error)
        return { success: false, message: "Failed to process checkout" }
    }
}

export async function getSalesGroupedByDate() {
    const sales = await prisma.sale.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            _count: {
                select: { items: true }
            }
        }
    })

    // Group by date
    const grouped = sales.reduce((acc, sale) => {
        const dateKey = sale.createdAt.toISOString().split('T')[0]
        if (!acc[dateKey]) {
            acc[dateKey] = {
                date: dateKey,
                totalSales: 0,
                totalRevenue: 0,
                transactions: []
            }
        }
        acc[dateKey].totalSales += 1
        acc[dateKey].totalRevenue += sale.total
        acc[dateKey].transactions.push({
            id: sale.id,
            total: sale.total,
            itemCount: sale._count.items,
            time: sale.createdAt.toISOString()
        })
        return acc
    }, {} as Record<string, { date: string; totalSales: number; totalRevenue: number; transactions: { id: number; total: number; itemCount: number; time: string }[] }>)

    return Object.values(grouped)
}

export async function getSalesByDate(date: string) {
    const startDate = new Date(date)
    startDate.setHours(0, 0, 0, 0)
    
    const endDate = new Date(date)
    endDate.setHours(23, 59, 59, 999)

    const sales = await prisma.sale.findMany({
        where: {
            createdAt: {
                gte: startDate,
                lte: endDate
            }
        },
        include: {
            items: true
        },
        orderBy: { createdAt: 'desc' }
    })

    const summary = {
        date,
        totalTransactions: sales.length,
        totalRevenue: sales.reduce((sum, sale) => sum + sale.total, 0),
        totalTax: sales.reduce((sum, sale) => sum + sale.tax, 0),
        totalSubtotal: sales.reduce((sum, sale) => sum + sale.subtotal, 0),
        itemsSold: sales.reduce((sum, sale) => sum + sale.items.reduce((s, i) => s + i.quantity, 0), 0)
    }

    return { sales, summary }
}
