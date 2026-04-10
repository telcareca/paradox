import { Header } from "@/components/header"
import { ProductGallery } from "@/components/product-gallery"
import { ProductInfo } from "@/components/product-info"
import { ProductDescription } from "@/components/product-description"
import { ProductDetails } from "@/components/product-details"
import { SellerCard } from "@/components/seller-card"
import { PurchaseCard } from "@/components/purchase-card"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
          {/* Coluna Principal */}
          <div className="flex-1 min-w-0 space-y-6">
            <ProductGallery />
            <div className="bg-card border border-border rounded-lg p-5">
              <ProductInfo />
            </div>
            <div className="bg-card border border-border rounded-lg p-5">
              <ProductDescription />
            </div>
            <div className="bg-card border border-border rounded-lg p-5">
              <ProductDetails />
            </div>
          </div>
          
          {/* Coluna Lateral - sem sticky, scroll normal */}
          <div className="w-full lg:w-[350px] shrink-0 space-y-4">
            <PurchaseCard />
            <SellerCard />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}
