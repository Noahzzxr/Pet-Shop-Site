import { useServices } from "@/hooks/use-services";
import { ServiceModal } from "@/components/ServiceModal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Services() {
  const { data: services, isLoading } = useServices();

  return (
    <div className="min-h-screen py-12 bg-secondary/20">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-display font-bold text-4xl mb-4">Serviços Profissionais</h1>
          <p className="text-lg text-muted-foreground">
            De banho e tosa a cuidados veterinários, oferecemos serviços de alto nível para manter seus pets felizes e saudáveis.
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services?.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden border-none shadow-lg h-full flex flex-col hover:shadow-xl transition-shadow duration-300">
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={service.imageUrl} 
                      alt={service.name} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                      <h3 className="text-white font-display font-bold text-2xl">{service.name}</h3>
                    </div>
                  </div>
                  <CardContent className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-lg font-bold">
                        <span>A partir de</span>
                        <span className="text-primary">R${Number(service.price).toFixed(2)}</span>
                      </div>
                      <ServiceModal service={service} />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
