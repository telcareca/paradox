"use client"

import { useState } from "react"
import Image from "next/image"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface FinalizeModalProps {
  onClose: () => void
}

export function FinalizeModal({ onClose }: FinalizeModalProps) {
  const [nome, setNome] = useState("")
  const [cpf, setCpf] = useState("486.045.598-33")

  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    if (numbers.length <= 3) return numbers
    if (numbers.length <= 6) return `${numbers.slice(0, 3)}.${numbers.slice(3)}`
    if (numbers.length <= 9) return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6)}`
    return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6, 9)}-${numbers.slice(9, 11)}`
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div>
            <h2 className="text-xl font-bold text-foreground">Finalize a compra</h2>
            <p className="text-sm text-muted-foreground">
              Revise e preencha os dados a seguir para finalizar a compra com segurança.
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* Produto */}
          <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-border">
            <Image
              src="/ps5-main.jpg"
              alt="PS5 1T SLIM MIDIA FISICA"
              width={56}
              height={56}
              className="rounded-lg object-cover"
            />
            <p className="font-medium text-foreground text-sm">PS5 1T SLIM MIDIA FISICA</p>
          </div>

          {/* Vendedor */}
          <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-border">
            <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center overflow-hidden">
              <Image
                src="/placeholder-user.jpg"
                alt="Vendedor"
                width={40}
                height={40}
                className="rounded-full object-cover"
              />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Vendedor: José C***** G***** S*****</p>
              <p className="text-sm text-muted-foreground">CPF: *** *** *** **</p>
            </div>
          </div>

          {/* Método de pagamento */}
          <div className="space-y-2">
            <p className="font-semibold text-foreground">Método de pagamento</p>
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border border-border">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-[#32BCAD] rounded flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">PIX</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Pix</p>
                  <p className="text-xs text-muted-foreground">A confirmação do seu pagamento é mais rápida</p>
                </div>
              </div>
              <p className="font-semibold text-foreground">R$ 4.159,89</p>
            </div>
          </div>

          {/* Valores */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Valor do Produto</span>
              <span className="text-foreground">R$ 3.900,00</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Garantia da OLX</span>
              <span className="text-foreground">R$ 239,99</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Entrega</span>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground line-through">R$ 51,73</span>
                <span className="text-foreground">R$ 19,90</span>
              </div>
            </div>
          </div>

          {/* Total */}
          <div className="flex justify-between py-2 border-t border-border">
            <span className="font-bold text-foreground">Total a pagar</span>
            <span className="font-bold text-foreground text-lg">R$ 4.159,89</span>
          </div>

          {/* Economia */}
          <div className="bg-[#F56E00]/10 rounded-lg p-3 text-center">
            <p className="text-sm font-medium text-[#F56E00]">
              $ Você economizou R$ 31,83
            </p>
          </div>

          {/* Formulário */}
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Nome completo*
              </label>
              <input
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Preencha o nome conforme seu RG"
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                CPF*
              </label>
              <input
                type="text"
                value={cpf}
                onChange={(e) => setCpf(formatCPF(e.target.value))}
                placeholder="000.000.000-00"
                maxLength={14}
                className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </div>

          {/* Botão Finalizar */}
          <Button 
            className="w-full bg-muted text-muted-foreground font-semibold py-6 cursor-not-allowed"
            disabled
          >
            Finalizar compra
          </Button>
        </div>
      </div>
    </div>
  )
}
