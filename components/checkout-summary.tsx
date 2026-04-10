import Image from "next/image"
import { Info } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CheckoutSummaryProps {
  onConfirm: () => void
}

export function CheckoutSummary({ onConfirm }: CheckoutSummaryProps) {
  return (
    <div className="bg-background border border-border rounded-lg p-5 space-y-4">
      <h2 className="text-xl font-bold text-foreground">Resumo</h2>

      {/* Produto */}
      <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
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
      <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
        <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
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
      <div className="space-y-3">
        <p className="font-semibold text-foreground">Método de pagamento</p>
        <div className="flex items-center justify-between">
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
      <div className="space-y-2 pt-2 border-t border-border">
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
      <div className="flex justify-between pt-2 border-t border-border">
        <span className="font-bold text-foreground">Total a pagar</span>
        <span className="font-bold text-foreground text-lg">R$ 4.159,89</span>
      </div>

      {/* Aviso Garantia */}
      <div className="flex items-start gap-2 text-sm text-muted-foreground">
        <Info size={16} className="shrink-0 mt-0.5" />
        <p>A garantia da OLX é cobrada para garantir seu reembolso em caso de problemas.</p>
      </div>

      {/* Botão Confirmar */}
      <Button 
        className="w-full bg-[#F56E00] hover:bg-[#E06500] text-white font-semibold py-6"
        onClick={onConfirm}
      >
        Confirmar pagamento
      </Button>

      {/* Termos */}
      <p className="text-xs text-muted-foreground text-center">
        Ao confirmar o pagamento, você declara que está concordando com os{" "}
        <a href="#" className="text-primary hover:underline">Termos e Condições</a>
        {" "}de uso da Garantia da OLX.
      </p>
    </div>
  )
}
