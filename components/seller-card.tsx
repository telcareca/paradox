import Image from "next/image"
import { Star, MessageCircle, Phone, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SellerCard() {
  return (
    <div className="bg-card border border-border rounded-lg p-5 space-y-4">
      <h3 className="text-sm font-semibold text-muted-foreground">Anunciante</h3>
      
      {/* Profile */}
      <div className="flex items-center gap-3">
        <div className="relative w-14 h-14 rounded-full overflow-hidden bg-muted">
          <Image
            src="/images/neuza.jpg"
            alt="Vendedor"
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1">
          <p className="font-bold text-foreground">Neuza</p>
          <div className="flex items-center gap-1 text-sm">
            <Star size={14} className="text-yellow-500 fill-yellow-500" />
            <span className="font-semibold text-foreground">4.8</span>
            <span className="text-muted-foreground">(127 avaliações)</span>
          </div>
        </div>
        <ChevronRight size={20} className="text-muted-foreground" />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 py-3 border-y border-border">
        <div className="text-center">
          <p className="text-lg font-bold text-foreground">23</p>
          <p className="text-xs text-muted-foreground">Anúncios ativos</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-foreground">2 anos</p>
          <p className="text-xs text-muted-foreground">No OLX</p>
        </div>
      </div>

      {/* Contact Buttons */}
      <div className="space-y-2">
        <Button variant="outline" className="w-full justify-start gap-2">
          <MessageCircle size={18} className="text-primary" />
          <span>Chat</span>
        </Button>
        <Button variant="outline" className="w-full justify-start gap-2">
          <Phone size={18} className="text-primary" />
          <span>Ver telefone</span>
        </Button>
      </div>
    </div>
  )
}
