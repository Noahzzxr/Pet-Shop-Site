import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Star, Truck, ShieldCheck, Heart } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary/5 pt-16 pb-32 lg:pt-32 lg:pb-48">
        <div className="container px-4 mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2 text-center lg:text-left"
            >
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
                #1 Pet Shop da Cidade
              </span>
              <h1 className="font-display font-bold text-5xl lg:text-7xl leading-tight mb-6 text-foreground">
                Seu Pet Merece o <span className="text-primary">Melhor</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Rações premium, brinquedos e serviços de banho e tosa profissionais. Tudo o que você precisa para manter seu amigo peludo feliz e saudável.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/products">
                  <Button size="lg" className="rounded-full px-8 text-lg h-14 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-1">
                    Ver Produtos <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" size="lg" className="rounded-full px-8 text-lg h-14 bg-white hover:bg-white/80 border-2">
                    Agendar Serviço
                  </Button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 rotate-3 hover:rotate-0 transition-transform duration-500">
                {/* Unsplash image: happy dog */}
                <img 
                  src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&q=80" 
                  alt="Cachorro Feliz" 
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 z-0 w-full h-full bg-secondary rounded-full blur-3xl opacity-50"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white dark:bg-card/50">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Truck, title: "Entrega Rápida", text: "Entrega no mesmo dia para pedidos feitos até as 14h." },
              { icon: ShieldCheck, title: "Garantia de Qualidade", text: "Trabalhamos apenas com produtos de marcas premium e confiáveis." },
              { icon: Heart, title: "Cuidado com Amor", text: "Nossos profissionais tratam seus pets como se fossem da família." },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-secondary/30 dark:bg-card p-8 rounded-3xl text-center hover:bg-secondary/50 transition-colors border border-transparent dark:border-border"
              >
                <div className="bg-white dark:bg-muted p-4 rounded-2xl w-16 h-16 mx-auto mb-6 flex items-center justify-center shadow-sm text-primary">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotion */}
      <section className="py-20">
        <div className="container px-4 mx-auto">
          <div className="bg-primary rounded-[3rem] p-12 lg:p-20 text-white relative overflow-hidden">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="max-w-xl">
                <h2 className="font-display font-bold text-4xl lg:text-5xl mb-6">Primeira vez? Ganhe 20% de Desconto!</h2>
                <p className="text-primary-foreground/80 text-lg mb-8">
                  Agende sua primeira sessão de banho e tosa conosco e receba um desconto especial. Trate seu pet com um dia de spa.
                </p>
                <Link href="/services">
                  <Button size="lg" variant="secondary" className="rounded-full px-8 font-bold text-primary">
                    Agendar Agora
                  </Button>
                </Link>
              </div>
              <div className="hidden md:block">
                {/* Unsplash image: cat grooming */}
                <img 
                  src="https://images.unsplash.com/photo-1513245543132-31f507417b26?w=500&q=80" 
                  alt="Gato no Banho" 
                  className="rounded-2xl shadow-lg rotate-6 hover:rotate-0 transition-transform duration-300 w-80"
                />
              </div>
            </div>
            {/* Background decorations */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-black/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
