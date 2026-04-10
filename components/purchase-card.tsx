import Link from "next/link"
import { Shield, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"

export function PurchaseCard() {
  return (
    <div className="bg-card border border-border rounded-lg p-5 space-y-4">
      {/* Price */}
      <div>
        <span className="text-2xl font-extrabold text-foreground">R$ 3.200</span>
      </div>

      {/* Buy Button */}
      <Link href="/checkout">
        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 text-base">
          Comprar agora
        </Button>
      </Link>

      {/* Features */}
      <div className="space-y-3 pt-2">
        <div className="flex items-start gap-3">
          <Shield size={20} className="text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-foreground">Garantia OLX</p>
            <p className="text-xs text-muted-foreground">
              Sua compra protegida do início ao fim
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Truck size={20} className="text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-foreground">Entrega Fácil</p>
            <p className="text-xs text-muted-foreground">
              Receba em casa com segurança
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
