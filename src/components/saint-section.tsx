import Image from 'next/image'
import { Card } from '@/components/ui/card'

export function SaintSection() {
  return (
    <section
      id="san-luis"
      className="from-secondary/20 to-background bg-gradient-to-b py-16"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center font-serif text-4xl font-bold text-balance md:text-5xl">
            San Luis María de Montfort
          </h2>

          <div className="grid items-center gap-12 md:grid-cols-2">
            <Image
              src="/ssm.jpg"
              alt="San Luis María de Montfort"
              className="w-full rounded-lg object-cover shadow-xl"
              width={500}
              height={500}
            />

            <div className="space-y-6">
              <Card className="bg-accent/5 border-accent/20 p-6">
                <p className="text-muted-foreground mb-1 text-sm">Nacimiento</p>
                <p className="font-semibold">
                  31 de enero de 1673, Montfort-sur-Meu, Francia
                </p>
              </Card>

              <Card className="bg-accent/5 border-accent/20 p-6">
                <p className="text-muted-foreground mb-1 text-sm">
                  Fallecimiento
                </p>
                <p className="font-semibold">
                  28 de abril de 1716, Saint-Laurent-sur-Sèvre, Francia
                </p>
              </Card>

              <Card className="bg-accent/5 border-accent/20 p-6">
                <p className="text-muted-foreground mb-1 text-sm">
                  Canonización
                </p>
                <p className="font-semibold">
                  20 de julio de 1947 por el Papa Pío XII
                </p>
              </Card>

              <div className="pt-4">
                <p className="text-foreground/90 mb-4 leading-relaxed">
                  Sacerdote francés, misionero apostólico y fundador de
                  congregaciones religiosas. Su profunda devoción a María y su
                  celo apostólico lo llevaron a predicar misiones populares por
                  toda Francia.
                </p>
                <p className="text-foreground/90 leading-relaxed">
                  Su obra más importante, el{' '}
                  <span className="font-semibold italic">
                    Tratado de la Verdadera Devoción
                  </span>
                  , permaneció oculta durante más de un siglo hasta su
                  descubrimiento en 1842, convirtiéndose en uno de los textos
                  marianos más influyentes de la historia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
