import { getAllRecipes } from "@/actions/recipe"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Edit } from "lucide-react"

export default async function RecipesPage() {
  const menuItems = await getAllRecipes()

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Recipes Overview</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {menuItems.map((item) => (
          <Card key={item.id} className="flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl">{item.name}</CardTitle>
                    <CardDescription>{item.category}</CardDescription>
                  </div>
                  <Button variant="ghost" size="icon" asChild>
                    <Link href={`/dashboard/menu/${item.id}`}>
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Edit Recipe</span>
                    </Link>
                  </Button>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              <Separator className="mb-4" />
              {item.recipes.length > 0 ? (
                <div className="space-y-2">
                  <h4 className="text-sm font-medium leading-none">Ingredients:</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {item.recipes.map((recipe) => (
                      <li key={recipe.id} className="flex justify-between">
                        <span>{recipe.ingredient.name}</span>
                        <span className="font-medium text-foreground">
                          {recipe.quantity} {recipe.ingredient.unit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="flex h-full items-center justify-center text-muted-foreground text-sm py-4">
                  No ingredients linked.
                </div>
              )}
            </CardContent>
          </Card>
        ))}
         {menuItems.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted-foreground">
                No menu items found. Go to Menu to create items.
            </div>
         )}
      </div>
    </div>
  )
}

