import { ChevronDown } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

export function Hero() {
  const images = ['fondo1.jpg', 'fondo2.jpg']
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-24 md:pt-0"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={images[Math.floor(Math.random() * images.length)]}
          alt="Virgen María"
          className="h-full w-full object-cover opacity-20"
          width={1000}
          height={1000}
        />
        <div className="from-primary/30 via-background/60 to-background absolute inset-0 bg-gradient-to-b" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="mx-auto max-w-4xl space-y-8">
          <h1 className="font-serif text-5xl leading-tight font-bold text-balance md:text-7xl lg:text-8xl">
            La Perfecta Devoción a{' '}
            <span className="text-primary">María Santísima</span>
          </h1>

          <p className="text-muted-foreground mx-auto max-w-2xl text-lg leading-relaxed text-pretty md:text-xl">
            Descubre la Esclavitud Mariana según San Luis María de Montfort: el
            camino más seguro, fácil y perfecto para llegar a Jesucristo
          </p>

          <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
            <Button size="lg" className="px-8 text-base">
              <Link href="/consagracion">Comenzar Consagración</Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="bg-transparent px-8 text-base"
            >
              <Link href="/que-es">Conocer más</Link>
            </Button>
          </div>

          <div className="mt-12 flex justify-center">
            <Link href="#que-es" className="animate-bounce">
              <ChevronDown className="text-primary h-8 w-8" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
