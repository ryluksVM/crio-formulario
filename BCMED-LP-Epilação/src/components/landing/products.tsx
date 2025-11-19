import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from 'next/link';

const products = [
  { 
    name: "Ácrus Aparelho Laser de Epilação Triple Wave - HTM", 
    price: "2.636,83", 
    image: PlaceHolderImages[0], 
    link: "https://api.whatsapp.com/send?phone=5511999134744&text=Ol%C3%A1,%20vim%20do%20site%20da%20LP%20de%20PRE%C3%87O%20GARANTIDO%20e%20quero%20condi%C3%A7%C3%B5es%20de%20BLACK%20no%20%C3%81crus%20Aparelho%20Laser%20de%20Epila%C3%A7%C3%A3o"
  },
  { 
    name: "Hakon - Laser 4D de Epilação - Medical San", 
    price: "2.506,26", 
    image: PlaceHolderImages[1], 
    link: "https://api.whatsapp.com/send?phone=5511999134744&text=Ol%C3%A1,%20vim%20do%20site%20da%20LP%20de%20PRE%C3%87O%20GARANTIDO%20e%20quero%20condi%C3%A7%C3%B5es%20de%20BLACK%20no%20Hakon%20Laser%204D%20de%20Epila%C3%A7%C3%A3o"
  },
  { 
    name: "Vega - Aparelho Laser de Alta Potência para Epilação - Ibramed", 
    price: "3.594,55", 
    image: PlaceHolderImages[2], 
    link: "https://api.whatsapp.com/send?phone=5511999134744&text=Ol%C3%A1,%20vim%20do%20site%20da%20LP%20de%20PRE%C3%87O%20GARANTIDO%20e%20quero%20condi%C3%A7%C3%B5es%20de%20BLACK%20no%20Vega%20Aparelho%20de%20Laser"
  },
  { 
    name: "Infinity One - Laser Four Wave de Epilação - Cromatic", 
    price: "1.781,46", 
    image: PlaceHolderImages[3], 
    link: "https://api.whatsapp.com/send?phone=5511999134744&text=Ol%C3%A1,%20vim%20do%20site%20da%20LP%20de%20PRE%C3%87O%20GARANTIDO%20e%20quero%20condi%C3%A7%C3%B5es%20de%20BLACK%20no%20Infinity%20One%20Laser"
  },
  {
    name: "Infinity Duos - epilação e remoção de tatuagem - Cromatic",
    price: "3.535,65",
    image: PlaceHolderImages[4],
    link: "https://api.whatsapp.com/send?phone=5511999134744&text=Ol%C3%A1,%20vim%20do%20site%20da%20LP%20de%20PRE%C3%87O%20GARANTIDO%20e%20quero%20condi%C3%A7%C3%B5es%20de%20BLACK%20no%20Infinity%20Duos"
  }
];

export function ProductsSection() {
    return (
        <section id="products" className="relative w-full overflow-hidden bg-[#101728] pt-8 md:pt-12 pb-12 md:pb-24 after:absolute after:inset-0 after:z-0 after:bg-[radial-gradient(40%_100%_at_50%_0%,hsl(var(--primary)/0.1),transparent_40%)] after:animate-aurora">
          <div className="container relative z-10 mx-auto px-4 md:px-6 max-w-7xl">
            <div className="max-w-4xl mx-auto text-center space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline text-white">
                Escolha Seu Equipamento de Epilação
              </h2>
              <p className="text-gray-200 text-base md:text-lg">
                Tecnologia de ponta com condições limitadas
              </p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 mt-8 md:mt-12 max-w-7xl mx-auto">
              {products.map((product) => {
                const productCard = (
                  <Card className="overflow-hidden bg-[#272E49] text-white flex flex-col h-full border-0">
                    <div className="relative w-full aspect-square">
                        <Image
                            alt={product.name}
                            className="object-cover"
                            src={product.image.imageUrl}
                            fill
                            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 25vw"
                            data-ai-hint={product.image.imageHint}
                        />
                    </div>
                    <CardContent className="p-0 flex flex-col flex-grow">
                      <div className="p-4 flex flex-col flex-grow">
                        <h3 className="text-sm font-bold flex-grow min-h-[3rem]">{product.name}</h3>
                        <div className="mt-2 flex flex-col">
                          <p className="text-sm font-semibold text-white">
                            Parcelas a partir de:
                          </p>
                          <p className="text-xl md:text-2xl font-bold text-primary whitespace-nowrap">
                            R$ {product.price}
                          </p>
                        </div>
                        <div className="mt-4">
                          <div className="bg-primary text-white text-center font-bold py-2 rounded-lg">
                            Ver oferta
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );

                return (
                  <div key={product.name}>
                    {product.link ? (
                      <Link href={product.link} target="_blank" rel="noopener noreferrer">
                        {productCard}
                      </Link>
                    ) : (
                      productCard
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
    )
}
