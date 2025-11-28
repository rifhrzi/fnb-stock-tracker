'use server'
import { prisma } from '@/lib/prisma'

export async function getStats() {
    const [totalIngredients, lowStockIngredients, totalMenuItems, totalRecipes] = await Promise.all([
        prisma.ingredient.count(),
        prisma.ingredient.count({
            where: {
                currentStock: {
                    lte: prisma.ingredient.fields.minStock
                }
            }
        }),
        prisma.menuItem.count(),
        prisma.recipe.count()
    ])

    return { totalIngredients, lowStockIngredients, totalMenuItems, totalRecipes }
}
