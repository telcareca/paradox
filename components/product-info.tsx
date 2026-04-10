import { Shield, Clock, Eye } from "lucide-react"

export function ProductInfo() {
  return (
    <div className="space-y-4">
      {/* Price */}
      <div>
        <span className="text-3xl font-extrabold text-foreground">R$ 3.200</span>
      </div>

      {/* Title */}
      <h1 className="text-xl font-bold text-foreground leading-tight">
        PlayStation 5 - PS5 Com Garantia E Nota Fiscal - 2 Controles + 3 Jogos
      </h1>

      {/* Badges */}
      <div className="flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-full">
          <Shield size={14} />
          Garantia OLX
        </span>
        <span className="inline-flex items-center gap-1.5 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full">
          Entrega Fácil
        </span>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
        <div className="flex items-center gap-1.5">
          <Clock size={16} />
          <span>Publicado há 2 dias</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Eye size={16} />
          <span>1.234 visualizações</span>
        </div>
      </div>
    </div>
  )
}
