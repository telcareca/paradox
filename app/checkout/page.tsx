"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, MapPin, Truck, Tag, CreditCard, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CheckoutSummary } from "@/components/checkout-summary"
import { FinalizeModal } from "@/components/finalize-modal"

export default function CheckoutPage() {
  const [showModal, setShowModal] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState("pix")

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          <button className="p-2 hover:bg-muted rounded-full">
            <ChevronLeft size={24} />
          </button>
          <Image
            src="/olx-logo.png"
            alt="OLX"
            width={48}
            height={24}
            className="object-contain"
          />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          {/* Coluna Principal */}
          <div className="flex-1 min-w-0 space-y-6">
            <h1 className="text-2xl font-bold text-foreground">Confirme sua compra</h1>

            {/* Entrega */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-foreground">Entrega</h2>
              <div className="bg-background border-2 border-primary rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <Truck className="text-primary" size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded font-medium">Recomendado</span>
                    </div>
                    <p className="font-semibold text-foreground mt-1">Entrega pela OLX</p>
                    <p className="text-sm text-muted-foreground">
                      Avenida Waldemar Tietz - até 989/990, 213, 366
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Conjunto Habitacional Padre José de Anchieta, São...
                    </p>
                    <button className="text-primary text-sm font-medium mt-2 hover:underline">
                      Mudar endereço
                    </button>
                  </div>
                  <div className="w-5 h-5 rounded-full border-2 border-primary bg-primary flex items-center justify-center">
                    <div className="w-2 h-2 bg-background rounded-full"></div>
                  </div>
                </div>
              </div>
            </section>

            {/* Prazo de entrega */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-foreground">Prazo de entrega</h2>
              <div className="bg-background border border-border rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border-2 border-primary bg-primary flex items-center justify-center">
                    <div className="w-2 h-2 bg-background rounded-full"></div>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Expressa</p>
                    <p className="text-sm text-muted-foreground">Até 5 dias úteis</p>
                  </div>
                </div>
              </div>

              {/* Aviso */}
              <div className="flex items-start gap-3 bg-primary/5 border border-primary/20 rounded-lg p-4">
                <Info className="text-primary shrink-0 mt-0.5" size={20} />
                <p className="text-sm text-foreground">
                  O vendedor tem um período mínimo de 5 dias para a postagem do produto. Se não for cumprido, você pode cancelar a compra e o valor será estornado automaticamente.
                </p>
              </div>
            </section>

            {/* Forma de pagamento */}
            <section className="space-y-3">
              <h2 className="text-lg font-semibold text-foreground">Forma de pagamento</h2>
              
              {/* Cupom */}
              <div className="bg-background border border-border rounded-lg p-4">
                <div className="flex items-center gap-3">
                  <Tag className="text-muted-foreground" size={20} />
                  <div>
                    <p className="font-medium text-foreground">Cupom de desconto</p>
                    <button className="text-primary text-sm font-medium hover:underline">
                      Adicionar
                    </button>
                  </div>
                </div>
              </div>

              {/* Pagamentos Digitais */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Pagamentos Digitais
                </p>
                
                {/* Pix */}
                <div 
                  className={`bg-background border rounded-lg p-4 cursor-pointer transition-colors ${
                    selectedPayment === "pix" ? "border-primary border-2" : "border-border"
                  }`}
                  onClick={() => setSelectedPayment("pix")}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedPayment === "pix" ? "border-primary bg-primary" : "border-muted-foreground"
                    }`}>
                      {selectedPayment === "pix" && <div className="w-2 h-2 bg-background rounded-full"></div>}
                    </div>
                    <div className="w-8 h-8 bg-[#32BCAD] rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">PIX</span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">Pix</p>
                      <p className="text-xs text-muted-foreground">A confirmação do seu pagamento é mais rápida</p>
                    </div>
                  </div>
                </div>

                {/* NuPay */}
                <div 
                  className={`bg-background border rounded-lg p-4 cursor-pointer transition-colors ${
                    selectedPayment === "nupay" ? "border-primary border-2" : "border-border"
                  }`}
                  onClick={() => setSelectedPayment("nupay")}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedPayment === "nupay" ? "border-primary bg-primary" : "border-muted-foreground"
                    }`}>
                      {selectedPayment === "nupay" && <div className="w-2 h-2 bg-background rounded-full"></div>}
                    </div>
                    <div className="w-8 h-8 bg-[#820AD1] rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">NU</span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">NuPay (Nubank)</p>
                      <p className="text-xs text-muted-foreground">Apenas para clientes Nubank</p>
                      <span className="text-xs bg-[#820AD1]/10 text-[#820AD1] px-2 py-0.5 rounded font-medium">
                        Parcelamento disponível
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cartão de Crédito */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Cartão de Crédito
                </p>
                
                <div className="bg-background border border-border rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-6 bg-muted rounded flex items-center justify-center">
                      <CreditCard className="text-muted-foreground" size={16} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">Pagar com dois cartões</p>
                    </div>
                    <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded font-medium">
                      Novidade
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Coluna Lateral - Resumo */}
          <div className="w-full lg:w-[380px] shrink-0">
            <CheckoutSummary onConfirm={() => setShowModal(true)} />
          </div>
        </div>
      </main>

      {/* Modal Finalize a compra */}
      {showModal && (
        <FinalizeModal onClose={() => setShowModal(false)} />
      )}
    </div>
  )
}
