import { useCart } from "@/hooks/use-cart";
import { useAuth } from "@/hooks/use-auth";
import { useCreateOrder } from "@/hooks/use-orders";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Trash2, Minus, Plus, ShoppingBag, Loader2 } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

export default function Cart() {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const { user } = useAuth();
  const createOrder = useCreateOrder();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleCheckout = async () => {
    if (!user) {
      toast({
        title: "Login Necessário",
        description: "Por favor, faça login para completar sua compra.",
        variant: "destructive",
      });
      setLocation("/auth");
      return;
    }

    try {
      await createOrder.mutateAsync({
        userId: user.id,
        items: items.map(item => ({
          productId: item.product.id,
          quantity: item.quantity
        }))
      });
      
      clearCart();
      toast({
        title: "Pedido Realizado!",
        description: "Obrigado por sua compra.",
      });
      setLocation("/");
    } catch (error) {
      toast({
        title: "Falha no Checkout",
        description: "Algo deu errado. Tente novamente.",
        variant: "destructive",
      });
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-4 text-center">
        <div className="bg-secondary/30 p-8 rounded-full mb-6">
          <ShoppingBag className="w-16 h-16 text-primary/50" />
        </div>
        <h1 className="font-display font-bold text-3xl mb-4">Seu carrinho está vazio</h1>
        <p className="text-muted-foreground mb-8 max-w-md">
          Parece que você ainda não adicionou nenhum agrado para o seu amigo peludo.
        </p>
        <Link href="/products">
          <Button size="lg" className="rounded-full px-8">
            Começar a Comprar
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 bg-muted/30">
      <div className="container px-4 mx-auto">
        <h1 className="font-display font-bold text-4xl mb-8">Carrinho de Compras</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div 
                  key={item.product.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-white dark:bg-card p-4 rounded-2xl flex gap-4 shadow-sm border border-border/50"
                >
                  <div className="w-24 h-24 bg-secondary/20 rounded-xl overflow-hidden flex-shrink-0">
                    <img 
                      src={item.product.imageUrl} 
                      alt={item.product.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-grow flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg">{item.product.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.product.category}</p>
                      </div>
                      <p className="font-bold text-lg">R${Number(item.product.price).toFixed(2)}</p>
                    </div>
                    
                    <div className="flex justify-between items-center mt-4">
                      <div className="flex items-center gap-3 bg-muted/50 rounded-lg p-1">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 rounded-md"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 rounded-md"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => removeFromCart(item.product.id)}
                      >
                        <Trash2 className="h-4 w-4 mr-2" /> Remover
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-card p-8 rounded-3xl shadow-lg border border-border/50 sticky top-24">
              <h2 className="font-display font-bold text-2xl mb-6">Resumo do Pedido</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>R${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Frete</span>
                  <span>Grátis</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-xl text-primary">
                  <span>Total</span>
                  <span>R${total.toFixed(2)}</span>
                </div>
              </div>

              <Button 
                className="w-full h-12 text-lg rounded-xl" 
                onClick={handleCheckout}
                disabled={createOrder.isPending}
              >
                {createOrder.isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processando...
                  </>
                ) : (
                  "Finalizar Compra"
                )}
              </Button>
              
              {!user && (
                <p className="text-xs text-center text-muted-foreground mt-4">
                  Você precisará entrar ou se cadastrar para finalizar seu pedido.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
