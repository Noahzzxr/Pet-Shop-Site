import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { CartProvider } from "@/hooks/use-cart";
import { Navigation } from "@/components/Navigation";

import Home from "@/pages/Home";
import Products from "@/pages/Products";
import Services from "@/pages/Services";
import Contact from "@/pages/Contact";
import Cart from "@/pages/Cart";
import Auth from "@/pages/Auth";
import Admin from "@/pages/Admin";
import NotFound from "@/pages/NotFound";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/products" component={Products} />
      <Route path="/services" component={Services} />
      <Route path="/contact" component={Contact} />
      <Route path="/cart" component={Cart} />
      <Route path="/auth" component={Auth} />
      <Route path="/admin" component={Admin} />
      <Route component={NotFound} />
    </Switch>
  );
}

import { ThemeProvider } from "@/hooks/use-theme";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="orelha-theme">
        <CartProvider>
          <div className="flex flex-col min-h-screen font-sans">
            <Navigation />
            <main className="flex-grow">
              <Router />
            </main>
            <footer className="bg-muted py-8 text-center text-sm text-muted-foreground">
              <div className="container mx-auto px-4">
                <p>© 2024 Orelha. Todos os direitos reservados.</p>
                <p className="mt-2">Feito com amor para pets.</p>
              </div>
            </footer>
          </div>
          <Toaster />
        </CartProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
