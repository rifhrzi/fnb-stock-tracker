'use client'

import { EditMenuDialog } from "@/components/menu/EditMenuDialog"
import { deleteMenuItem } from "@/actions/menu"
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
import Link from "next/link"
import { formatIDR } from "@/lib/utils"

interface MenuItem {
    id: number
    name: string
    price: number
    category: string | null
}

export function MenuTable({ menuItems }: { menuItems: MenuItem[] }) {
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)

  async function handleDelete(id: number) {
      if (confirm("Are you sure you want to delete this menu item?")) {
          await deleteMenuItem(id)
      }
  }

  return (
    <>
        <div className="border rounded-lg bg-background shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead className="w-[100px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {menuItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>{item.category || "-"}</TableCell>
                <TableCell>{formatIDR(item.price)}</TableCell>
                <TableCell className="flex items-center gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/dashboard/menu/${item.id}`}>Recipe</Link>
                  </Button>
                   <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => setEditingItem(item)}>
                                <Pencil className="mr-2 h-4 w-4" />
                                Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600" onClick={() => handleDelete(item.id)}>
                                <Trash className="mr-2 h-4 w-4" />
                                Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {menuItems.length === 0 && (
                <TableRow>
                    <TableCell colSpan={4} className="text-center h-24">
                        No menu items found.
                    </TableCell>
                </TableRow>
             )}
          </TableBody>
        </Table>
      </div>

      {editingItem && (
          <EditMenuDialog 
            menuItem={editingItem} 
            open={!!editingItem} 
            onOpenChange={(open) => !open && setEditingItem(null)} 
          />
      )}
    </>
  )
}

