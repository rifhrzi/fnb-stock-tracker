'use client'

import { useState } from "react"
import { addIngredientToRecipe, removeIngredientFromRecipe } from "@/actions/recipe"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Trash2 } from "lucide-react"

interface Ingredient {
    id: number
    name: string
    unit: string
}

interface Recipe {
    id: number
    ingredient: Ingredient
    quantity: number
}

interface MenuItem {
    id: number
    name: string
    recipes: Recipe[]
}

export function RecipeManager({ menuItem, allIngredients }: { menuItem: MenuItem, allIngredients: Ingredient[] }) {
    const [selectedIngredient, setSelectedIngredient] = useState<string>("")
    const [quantity, setQuantity] = useState<string>("")

    async function handleAdd() {
        if (!selectedIngredient || !quantity) return
        await addIngredientToRecipe(menuItem.id, parseInt(selectedIngredient), parseFloat(quantity))
        setQuantity("")
        setSelectedIngredient("")
    }

    async function handleRemove(recipeId: number) {
        await removeIngredientFromRecipe(menuItem.id, recipeId)
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-end border p-4 rounded-lg bg-card">
                <div className="space-y-2 w-full sm:w-[200px]">
                    <label className="text-sm font-medium">Ingredient</label>
                    <Select value={selectedIngredient} onValueChange={setSelectedIngredient}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select ingredient" />
                        </SelectTrigger>
                        <SelectContent>
                            {allIngredients.map((ing) => (
                                <SelectItem key={ing.id} value={ing.id.toString()}>
                                    {ing.name} ({ing.unit})
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2 w-full sm:w-[150px]">
                    <label className="text-sm font-medium">Quantity</label>
                    <Input
                        type="number"
                        step="0.01"
                        placeholder="Amount"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                    />
                </div>
                <Button onClick={handleAdd} className="w-full sm:w-auto">Add to Recipe</Button>
            </div>

            <div className="border rounded-lg bg-background shadow-sm">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Ingredient</TableHead>
                            <TableHead>Quantity</TableHead>
                            <TableHead className="w-[50px]"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {menuItem.recipes.map((recipe) => (
                            <TableRow key={recipe.id}>
                                <TableCell>{recipe.ingredient.name}</TableCell>
                                <TableCell>{recipe.quantity} {recipe.ingredient.unit}</TableCell>
                                <TableCell>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => handleRemove(recipe.id)}
                                    >
                                        <Trash2 className="h-4 w-4 text-red-500" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                         {menuItem.recipes.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={3} className="text-center h-24">
                                    No ingredients linked yet.
                                </TableCell>
                            </TableRow>
                         )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}

