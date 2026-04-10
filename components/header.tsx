"use client"

import Image from "next/image"
import { Search, Heart, MessageCircle, User, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Image
              src="/olx-logo.png"
              alt="OLX"
              width={56}
              height={36}
              className="h-9 w-auto"
            />
            
            {/* Search Bar - Desktop */}
            <div className="hidden md:flex items-center flex-1 max-w-xl">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <input
                  type="text"
                  placeholder="Buscar no OLX"
                  className="w-full pl-10 pr-4 py-2.5 bg-secondary border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Heart size={22} className="text-muted-foreground" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <MessageCircle size={22} className="text-muted-foreground" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <User size={22} className="text-muted-foreground" />
            </Button>
            <Button className="hidden md:flex bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-4">
              Anunciar
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu size={24} />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
