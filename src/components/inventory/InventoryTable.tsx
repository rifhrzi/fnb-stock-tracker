'use client'

import { AddIngredientDialog } from "@/components/inventory/AddIngredientDialog"
import { EditIngredientDialog } from "@/components/inventory/EditIngredientDialog"
import { deleteIngredient } from "@/actions/inventory"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Pencil, Trash } from "lucide-react"
import { useState } from "react"
import { formatIDR } from "@/lib/utils"

interface Ingredient {
    id: number
    name: string
    unit: string
    currentStock: number
    minStock: number
    costPerUnit: number | null
}

export function InventoryTable({ ingredients }: { ingredients: Ingredient[] }) {
  const [editingIngredient, setEditingIngredient] = useState<Ingredient | null>(null)

  async function handleDelete(id: number) {
      if (confirm("Are you sure you want to delete this ingredient?")) {
          await deleteIngredient(id)
      }
  }

  return (
    <>
        <div className="border rounded-lg bg-background shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Unit</TableHead>
              <TableHead>Current Stock</TableHead>
              <TableHead>Min Stock</TableHead>
              <TableHead>Cost/Unit</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ingredients.map((ingredient) => (
              <TableRow key={ingredient.id}>
                <TableCell className="font-medium">{ingredient.name}</TableCell>
                <TableCell>{ingredient.unit}</TableCell>
                <TableCell>{ingredient.currentStock}</TableCell>
                <TableCell>{ingredient.minStock}</TableCell>
                <TableCell>
                  {ingredient.costPerUnit ? formatIDR(ingredient.costPerUnit) : "-"}
                </TableCell>
                <TableCell>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => setEditingIngredient(ingredient)}>
                                <Pencil className="mr-2 h-4 w-4" />
                                Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600" onClick={() => handleDelete(ingredient.id)}>
                                <Trash className="mr-2 h-4 w-4" />
                                Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
             {ingredients.length === 0 && (
                <TableRow>
                    <TableCell colSpan={6} className="text-center h-24">
                        No ingredients found.
                    </TableCell>
                </TableRow>
             )}
          </TableBody>
        </Table>
      </div>

      {editingIngredient && (
          <EditIngredientDialog 
            ingredient={editingIngredient} 
            open={!!editingIngredient} 
            onOpenChange={(open) => !open && setEditingIngredient(null)} 
          />
      )}
    </>
  )
}

