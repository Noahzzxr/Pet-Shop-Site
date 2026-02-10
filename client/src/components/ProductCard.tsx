import { Product } from "@shared/schema";
import { useCart } from "@/hooks/use-cart";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Plus } from "lucide-react";
import { motion } from "framer-motion";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
    >
      <Card className="h-full overflow-hidden border-border/50 shadow-sm hover:shadow-lg transition-all duration-300 group rounded-2xl">
        <div className="aspect-square relative overflow-hidden bg-secondary/50">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <Badge className="absolute top-3 left-3 bg-white/90 text-primary backdrop-blur-md hover:bg-white">
            {product.category}
          </Badge>
        </div>
        <CardContent className="p-5">
          <h3 className="font-display font-bold text-lg mb-2 line-clamp-1">{product.name}</h3>
          <p className="text-muted-foreground text-sm line-clamp-2 h-10 mb-2">
            {product.description}
          </p>
          <p className="text-xl font-bold text-primary">
            ${Number(product.price).toFixed(2)}
          </p>
        </CardContent>
        <CardFooter className="p-5 pt-0">
          <Button 
            className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors gap-2"
            onClick={() => addToCart(product)}
          >
            <Plus className="h-4 w-4" /> Add to Cart
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
