import { AddIngredientDialog } from "@/components/inventory/AddIngredientDialog"
import { InventoryTable } from "@/components/inventory/InventoryTable"
import { getIngredients } from "@/actions/inventory"

export default async function InventoryPage() {
  const ingredients = await getIngredients()

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Inventory</h1>
        <AddIngredientDialog />
      </div>
      
      <InventoryTable ingredients={ingredients} />
    </div>
  )
}
