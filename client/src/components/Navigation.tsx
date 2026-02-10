import { Link, useLocation } from "wouter";
import { useCart } from "@/hooks/use-cart";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { ShoppingCart, PawPrint, Menu, X, LogOut, User as UserIcon } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

import { ThemeToggle } from "./ThemeToggle";

export function Navigation() {
  const [location] = useLocation();
  const { itemCount } = useCart();
  const { user, logout } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const links = [
    { href: "/", label: "Início" },
    { href: "/products", label: "Produtos" },
    { href: "/services", label: "Serviços" },
    { href: "/contact", label: "Contato" },
  ];

  const handleLogout = () => {
    logout();
  };

  const NavContent = ({ mobile = false }) => (
    <>
      {links.map((link) => (
        <Link 
          key={link.href} 
          href={link.href}
          className={`text-sm font-medium transition-colors hover:text-primary ${
            location === link.href ? "text-primary font-bold" : "text-foreground/70"
          } ${mobile ? "text-lg py-2" : ""}`}
          onClick={() => mobile && setIsMobileOpen(false)}
        >
          {link.label}
        </Link>
      ))}
      
      {user?.role === "admin" && (
        <Link 
          href="/admin"
          className={`text-sm font-medium transition-colors hover:text-primary ${
            location === "/admin" ? "text-primary font-bold" : "text-foreground/70"
          } ${mobile ? "text-lg py-2" : ""}`}
          onClick={() => mobile && setIsMobileOpen(false)}
        >
          Admin
        </Link>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-xl text-primary-foreground">
            <PawPrint className="h-5 w-5" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">Orelha</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <NavContent />
        </nav>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link href="/cart">
            <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary relative">
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center border-2 border-background">
                  {itemCount}
                </span>
              )}
            </Button>
          </Link>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-primary/10 hover:text-primary">
                  <UserIcon className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem className="font-medium text-primary">
                  {user.name}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout} className="text-red-500 cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/auth">
              <Button size="sm" className="hidden md:flex">Entrar</Button>
            </Link>
          )}

          {/* Mobile Menu */}
          <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-6 mt-10">
                <NavContent mobile />
                {!user && (
                  <Link href="/auth">
                    <Button className="w-full" onClick={() => setIsMobileOpen(false)}>Sign In</Button>
                  </Link>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
