import { useState } from "react";
import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const categories = ["Todos", "Ração", "Brinquedos", "Higiene", "Acessórios"];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const { data: products, isLoading } = useProducts(
    activeCategory === "Todos" ? undefined : activeCategory
  );

  return (
    <div className="min-h-screen py-12">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="font-display font-bold text-4xl mb-3">Nossos Produtos</h1>
            <p className="text-muted-foreground text-lg">
              Tudo o que seu pet precisa, entregue na sua porta.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                onClick={() => setActiveCategory(cat)}
                className="rounded-full"
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {products?.length === 0 && (
              <div className="col-span-full text-center py-20 text-muted-foreground">
                Nenhum produto encontrado nesta categoria.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
