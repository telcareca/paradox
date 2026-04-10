"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const description = `Console PlayStation 5 em perfeito estado de funcionamento e conservação. Acompanha todos os acessórios originais + jogos!

O que está incluso:
• Console PS5 (versão com disco)
• 2 Controles DualSense originais
• Todos os cabos (HDMI, energia, USB)
• Caixa original
• 3 Jogos físicos

Destaques:
• Sem riscos ou marcas de uso
• Funcionando 100%
• Controles em ótimo estado
• Garantia coberta pela OLX

Compre com segurança — transação protegida pela Garantia OLX!

Retirada em Santo André - SP ou envio via Entrega Fácil.

Preço fixo, não aceito trocas.`

export function ProductDescription() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div>
      <h2 className="text-lg font-bold text-foreground mb-3">Descrição</h2>
      
      <div className={`text-sm text-foreground whitespace-pre-line leading-relaxed ${expanded ? "" : "max-h-40 overflow-hidden relative"}`}>
        {description}
        {!expanded && (
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-card to-transparent" />
        )}
      </div>
      
      {!expanded && (
        <button
          onClick={() => setExpanded(true)}
          className="text-primary font-semibold text-sm mt-2 flex items-center gap-1 hover:underline"
        >
          Ver descrição completa
          <ChevronDown size={16} />
        </button>
      )}
    </div>
  )
}
