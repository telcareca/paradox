import { MapPin } from "lucide-react"

const details = [
  { label: "Categoria", value: "Consoles De Vídeo Game" },
  { label: "Marca do Console", value: "Sony" },
  { label: "Modelo", value: "Playstation 5" },
  { label: "Condição", value: "Novo" },
  { label: "Características", value: "Inclui Cabos, Inclui Caixa, Inclui Controles, Inclui Jogos" },
  { label: "Aceita trocas", value: "Não" },
]

export function ProductDetails() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-foreground mb-3">Detalhes</h2>
        <div className="border border-border rounded-lg overflow-hidden">
          {details.map((item, index) => (
            <div
              key={item.label}
              className={`flex text-sm ${index % 2 === 0 ? "bg-card" : "bg-muted/50"}`}
            >
              <span className="w-1/3 py-3 px-4 font-semibold text-muted-foreground">
                {item.label}
              </span>
              <span className="w-2/3 py-3 px-4 text-foreground">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-start gap-2 text-sm text-muted-foreground">
        <MapPin size={18} className="text-primary mt-0.5 shrink-0" />
        <span>Vila Camilópolis, Santo André, SP, 09230590</span>
      </div>
    </div>
  )
}
