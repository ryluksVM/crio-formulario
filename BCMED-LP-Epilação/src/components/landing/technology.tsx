import { Button } from "@/components/ui/button";
import Link from 'next/link';

export function TechnologySection() {
    return (
        <section id="technology" className="relative w-full overflow-hidden bg-[#101728] pt-12 md:pt-24 pb-12 md:pb-24">
          <div className="container relative z-10 mx-auto px-4 md:px-6 max-w-7xl">
            <div className="max-w-4xl mx-auto text-center space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline text-white">
                Tecnologia de Epilação
              </h2>
              <p className="text-gray-200 text-base md:text-lg">
                A tecnologia de Epilação garante resultados superiores em epilação e ainda oferece um dos melhores retornos financeiros do mercado. Com nossos equipamentos, sua clínica aumenta a eficiência, atrai mais clientes e alcança lucro em pouco tempo.
              </p>
            </div>
            <div className="mt-12 grid gap-8 grid-cols-1 max-w-sm mx-auto">
                <div className="text-center">
                    <p className="text-5xl font-bold text-primary">4 a 8 meses</p>
                    <p className="text-xl text-white mt-2">Retorno do Investimento (ROI)</p>
                    <p className="text-gray-400 mt-1 text-sm">Essa é uma estimativa geral, com base na média de valores dos equipamentos e 4 clientes por dia.</p>
                </div>
            </div>

            <div className="mt-16 max-w-4xl mx-auto text-left space-y-6 border-t border-gray-700 pt-12">
              <h3 className="text-2xl font-bold font-headline text-white text-center">
                Epilação vs. Depilação: Qual a diferença?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-[#272E49] p-6 rounded-lg">
                  <h4 className="text-xl font-bold text-primary">Epilação a Laser</h4>
                  <p className="text-gray-300 mt-2">
                    Remove o pelo por completo, atingindo e destruindo o folículo piloso (a raiz) através da energia do laser. Este método impede que o pelo volte a crescer, oferecendo uma solução definitiva e duradoura.
                  </p>
                </div>
                <div className="bg-[#272E49] p-6 rounded-lg">
                  <h4 className="text-xl font-bold text-white">Depilação Comum</h4>
                  <p className="text-gray-300 mt-2">
                    Corta ou remove apenas a parte visível do pelo, acima da pele. Métodos como cera, lâmina e cremes não destroem a raiz, por isso o pelo volta a crescer em poucos dias ou semanas.
                  </p>
                </div>
              </div>
              <div className="mt-12 text-center">
                <Link href="https://api.whatsapp.com/send/?phone=5511999134744&text=Ol%C3%A1,%20vim%20do%20site%20da%20LP%20de%20PRE%C3%87O%20GARANTIDO%20e%20quero%20condi%C3%A7%C3%B5es%20de%20BLACK%20para%20o%20meu%20equipamento%20de%20Epila%C3%A7%C3%A3o" target="_blank" rel="noopener noreferrer">
                    <Button 
                      size="lg" 
                      className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg py-4 px-8"
                    >
                      Garantir Desconto
                    </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
    )
}