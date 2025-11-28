'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function getMenuItems() {
  return await prisma.menuItem.findMany({
    orderBy: { name: 'asc' }
  })
}

export async function getMenuItemsWithStock() {
  const menuItems = await prisma.menuItem.findMany({
    orderBy: { name: 'asc' },
    include: {
      recipes: {
        include: {
          ingredient: true
        }
      }
    }
  })

  // Calculate max available quantity for each menu item
  return menuItems.map(item => {
    let maxAvailable = Infinity

    if (item.recipes.length === 0) {
      // No recipe defined, unlimited availability
      maxAvailable = 999
    } else {
      // Calculate based on ingredient stock
      for (const recipe of item.recipes) {
        if (recipe.quantity > 0) {
          const possibleFromIngredient = Math.floor(
            recipe.ingredient.currentStock / recipe.quantity
          )
          maxAvailable = Math.min(maxAvailable, possibleFromIngredient)
        }
      }
    }

    // Cap at reasonable number and ensure non-negative
    maxAvailable = Math.max(0, Math.min(maxAvailable, 999))

    return {
      id: item.id,
      name: item.name,
      price: item.price,
      category: item.category,
      maxAvailable,
      hasRecipe: item.recipes.length > 0
    }
  })
}

export async function createMenuItem(formData: FormData) {
  const name = formData.get('name') as string
  const price = parseFloat(formData.get('price') as string) || 0
  const category = formData.get('category') as string

  await prisma.menuItem.create({
    data: {
      name,
      price,
      category
    }
  })

  revalidatePath('/dashboard/menu')
}

export async function updateMenuItem(id: number, formData: FormData) {
  const name = formData.get('name') as string
  const price = parseFloat(formData.get('price') as string) || 0
  const category = formData.get('category') as string

  await prisma.menuItem.update({
    where: { id },
    data: {
      name,
      price,
      category
    }
  })

  revalidatePath('/dashboard/menu')
}

export async function deleteMenuItem(id: number) {
  await prisma.menuItem.delete({
    where: { id }
  })
  revalidatePath('/dashboard/menu')
}
