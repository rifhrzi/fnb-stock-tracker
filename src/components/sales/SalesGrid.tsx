'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { registerSale } from "@/actions/sales"
import { toast } from "sonner"
import { formatIDR } from "@/lib/utils"

interface MenuItem {
    id: number
    name: string
    price: number
    category: string | null
}

export function SalesGrid({ menuItems }: { menuItems: MenuItem[] }) {
    
    async function handleSale(item: MenuItem) {
        toast.promise(registerSale(item.id), {
            loading: 'Registering sale...',
            success: (data) => {
                 if (data.success) return `${data.message}: ${item.name}`
                 throw new Error(data.message)
            },
            error: (err) => `Error: ${err.message}`
        })
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {menuItems.map((item) => (
                <Card 
                    key={item.id} 
                    className="cursor-pointer hover:bg-accent transition-colors"
                    onClick={() => handleSale(item)}
                >
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg">{item.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{formatIDR(item.price)}</div>
                        <p className="text-xs text-muted-foreground">{item.category}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}

