import Image from 'next/image'
import Link from 'next/link'
import { Card } from '@/components/ui/card'

export function Introduction() {
  return (
    <section
      id="que-es"
      className="from-background via-background to-secondary/10 bg-gradient-to-b py-16"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-center font-serif text-4xl font-bold text-balance md:text-5xl">
            ¿Qué es la Esclavitud Mariana?
          </h2>

          <p className="text-muted-foreground mb-8 text-center text-lg leading-relaxed text-pretty">
            Una entrega total y perfecta de sí mismo a la Santísima Virgen María
          </p>

          <Card className="p-8 shadow-lg md:p-12">
            <div className="prose prose-lg max-w-none">
              <p className="text-foreground/90 mb-6 leading-relaxed">
                La Esclavitud Mariana es una forma de consagración a Jesucristo
                por medio de María, enseñada por San Luis María de Montfort en
                su obra maestra{' '}
                <span className="font-semibold italic">
                  &quot;Tratado de la Verdadera Devoción a la Santísima
                  Virgen&quot;
                </span>
                .
              </p>

              <p className="text-foreground/90 mb-6 leading-relaxed">
                No se trata de una esclavitud en el sentido mundano, sino de una{' '}
                <span className="text-primary font-semibold">
                  entrega amorosa y voluntaria
                </span>{' '}
                de todo nuestro ser a María, para que Ella nos conduzca más
                perfectamente a su Hijo Jesús.
              </p>

              <blockquote className="border-accent text-foreground/80 my-8 border-l-4 py-2 pl-6 italic">
                &quot;Toda nuestra perfección consiste en ser conformes, unidos
                y consagrados a Jesucristo. Por eso, la más perfecta de todas
                las devociones es, sin duda alguna, la que nos conforma, une y
                consagra más perfectamente a Jesucristo.&quot;
                <footer className="text-muted-foreground mt-2 text-sm not-italic">
                  — San Luis María de Montfort
                </footer>
              </blockquote>

              <div className="mt-12 grid gap-6 md:grid-cols-3">
                <div className="text-center">
                  <div className="bg-primary/10 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full">
                    <Link href="/que-es">
                      <Image
                        src="/numero1.png"
                        alt="Aprender"
                        width={64}
                        height={64}
                      />
                    </Link>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">Aprender</h3>
                  <p className="text-muted-foreground text-sm">
                    María nos protege del enemigo y nos guía sin error. Es el
                    camino más seguro.
                  </p>
                </div>

                <div className="text-center">
                  <div className="bg-primary/10 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full">
                    <Link href="/consagracion">
                      <Image
                        src="/numero2.png"
                        alt="Consagrarse"
                        width={64}
                        height={64}
                      />
                    </Link>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">Consagrarse</h3>
                  <p className="text-muted-foreground text-sm">
                    Por María llegamos a Jesús con mayor facilidad. Es el camino
                    más fácil.
                  </p>
                </div>

                <div className="text-center">
                  <div className="bg-primary/10 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full">
                    <Link href="/grupos">
                      <Image
                        src="/numero3.png"
                        alt="Profundizar"
                        width={64}
                        height={64}
                      />
                    </Link>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">Profundizar</h3>
                  <p className="text-muted-foreground text-sm">
                    Es el camino que siguió el mismo Jesucristo. Es el camino
                    más perfecto.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
