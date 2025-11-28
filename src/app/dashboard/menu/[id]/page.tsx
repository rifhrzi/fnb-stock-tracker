import { getMenuWithRecipe } from "@/actions/recipe"
import { getIngredients } from "@/actions/inventory"
import { RecipeManager } from "@/components/menu/RecipeManager"
import { notFound } from "next/navigation"

type Props = {
    params: Promise<{ id: string }>
}

export default async function MenuDetailPage({ params }: Props) {
    const { id } = await params
    const menuItemId = parseInt(id)
    
    const [menuItem, ingredients] = await Promise.all([
        getMenuWithRecipe(menuItemId),
        getIngredients()
    ])

    if (!menuItem) {
        notFound()
    }

    return (
        <div className="p-6 space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">{menuItem.name}</h1>
                <p className="text-muted-foreground">Recipe Management</p>
            </div>

            <RecipeManager menuItem={menuItem} allIngredients={ingredients} />
        </div>
    )
}

