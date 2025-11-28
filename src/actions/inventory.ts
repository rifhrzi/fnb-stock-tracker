'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function getIngredients() {
  return await prisma.ingredient.findMany({
    orderBy: { name: 'asc' }
  })
}

export async function createIngredient(formData: FormData) {
  const name = formData.get('name') as string
  const unit = formData.get('unit') as string
  const currentStock = parseFloat(formData.get('currentStock') as string) || 0
  const minStock = parseFloat(formData.get('minStock') as string) || 0
  const costPerUnit = formData.get('costPerUnit') ? parseFloat(formData.get('costPerUnit') as string) : null

  await prisma.ingredient.create({
    data: {
      name,
      unit,
      currentStock,
      minStock,
      costPerUnit
    }
  })

  revalidatePath('/dashboard/inventory')
}

export async function updateIngredient(id: number, formData: FormData) {
  const name = formData.get('name') as string
  const unit = formData.get('unit') as string
  const currentStock = parseFloat(formData.get('currentStock') as string) || 0
  const minStock = parseFloat(formData.get('minStock') as string) || 0
  const costPerUnit = formData.get('costPerUnit') ? parseFloat(formData.get('costPerUnit') as string) : null

  await prisma.ingredient.update({
    where: { id },
    data: {
      name,
      unit,
      currentStock,
      minStock,
      costPerUnit
    }
  })

  revalidatePath('/dashboard/inventory')
}

export async function deleteIngredient(id: number) {
  await prisma.ingredient.delete({
    where: { id }
  })
  revalidatePath('/dashboard/inventory')
}
