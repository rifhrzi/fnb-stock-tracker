'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function getMenuWithRecipe(id: number) {
  return await prisma.menuItem.findUnique({
    where: { id },
    include: {
      recipes: {
        include: {
          ingredient: true
        }
      }
    }
  })
}

export async function getAllRecipes() {
  return await prisma.menuItem.findMany({
    include: {
      recipes: {
        include: {
          ingredient: true
        }
      }
    },
    orderBy: { name: 'asc' }
  })
}

export async function addIngredientToRecipe(menuItemId: number, ingredientId: number, quantity: number) {
  // Check if already exists
  const existing = await prisma.recipe.findUnique({
    where: {
      menuItemId_ingredientId: {
        menuItemId,
        ingredientId
      }
    }
  })

  if (existing) {
    // Update quantity
     await prisma.recipe.update({
        where: { id: existing.id },
        data: { quantity }
     })
  } else {
     await prisma.recipe.create({
        data: {
            menuItemId,
            ingredientId,
            quantity
        }
     })
  }

  revalidatePath(`/dashboard/menu/${menuItemId}`)
  revalidatePath('/dashboard/recipes')
}

export async function removeIngredientFromRecipe(menuItemId: number, recipeId: number) {
    await prisma.recipe.delete({
        where: { id: recipeId }
    })
    revalidatePath(`/dashboard/menu/${menuItemId}`)
    revalidatePath('/dashboard/recipes')
}
