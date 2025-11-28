import { AddMenuDialog } from "@/components/menu/AddMenuDialog"
import { MenuTable } from "@/components/menu/MenuTable"
import { getMenuItems } from "@/actions/menu"

export default async function MenuPage() {
  const menuItems = await getMenuItems()

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Menu</h1>
        <AddMenuDialog />
      </div>

      <MenuTable menuItems={menuItems} />
    </div>
  )
}
