import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-bold text-foreground mb-4">Sobre o OLX</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Quem somos</a></li>
              <li><a href="#" className="hover:text-primary">Carreiras</a></li>
              <li><a href="#" className="hover:text-primary">Imprensa</a></li>
              <li><a href="#" className="hover:text-primary">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-foreground mb-4">Ajuda</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Central de Ajuda</a></li>
              <li><a href="#" className="hover:text-primary">Segurança</a></li>
              <li><a href="#" className="hover:text-primary">Dicas de Compra</a></li>
              <li><a href="#" className="hover:text-primary">Dicas de Venda</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-primary">Privacidade</a></li>
              <li><a href="#" className="hover:text-primary">Cookies</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-foreground mb-4">Redes Sociais</h4>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/10 transition-colors">
                <Facebook size={20} className="text-muted-foreground" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/10 transition-colors">
                <Instagram size={20} className="text-muted-foreground" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/10 transition-colors">
                <Twitter size={20} className="text-muted-foreground" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/10 transition-colors">
                <Youtube size={20} className="text-muted-foreground" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-6 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; 2024 OLX - Todos os direitos reservados</p>
        </div>
      </div>
    </footer>
  )
}
