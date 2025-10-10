import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { Button } from '@/components/ui/button'
import { Calendar, BookOpen, Heart } from 'lucide-react'
import Link from 'next/link'

export default function ConsagracionPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <PageHero
        title="Consagración Total"
        description="Darse todo entero a María y a Jesús por ella"
      />

      {/* What is Consecration */}
      <section className="py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="mb-6 flex items-center gap-3">
                <Heart className="text-accent h-8 w-8" />
                <h2 className="text-foreground font-serif text-4xl font-bold">
                  ¿Qué es la consagración total?
                </h2>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed">
                San Luis María Grignion de Montfort define la consagración (o
                santa esclavitud de Amor) como darse todo entero a María y a
                Jesús por ella; hacer todas las cosas con, en, por y para María.
                La perfección consiste en estar conformes, unidos y consagrados
                a Jesucristo. Como María es la criatura más conforme a Cristo,
                la devoción más perfecta es la que más nos conforma a la
                Santísima Virgen.
              </p>
            </div>

            {/* How to Consecrate */}
            <div className="bg-card border-border space-y-6 rounded-lg border p-8">
              <div className="mb-6 flex items-center gap-3">
                <BookOpen className="text-accent h-8 w-8" />
                <h2 className="text-foreground font-serif text-4xl font-bold">
                  ¿Cómo consagrarse?
                </h2>
              </div>
              <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                La consagración requiere una preparación de 33 días, que
                Montfort distribuye en periodos de:
              </p>
              <div className="space-y-4">
                <div className="bg-primary/5 flex items-start gap-4 rounded-lg p-4">
                  <div className="bg-primary text-primary-foreground flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full font-bold">
                    12
                  </div>
                  <div>
                    <h3 className="mb-1 text-lg font-semibold">
                      Vaciarse del espíritu del mundo
                    </h3>
                    <p className="text-muted-foreground">
                      Primeros 12 días de preparación
                    </p>
                  </div>
                </div>
                <div className="bg-primary/5 flex items-start gap-4 rounded-lg p-4">
                  <div className="bg-primary text-primary-foreground flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full font-bold">
                    7
                  </div>
                  <div>
                    <h3 className="mb-1 text-lg font-semibold">
                      Conocimiento de uno mismo
                    </h3>
                    <p className="text-muted-foreground">Siguientes 7 días</p>
                  </div>
                </div>
                <div className="bg-primary/5 flex items-start gap-4 rounded-lg p-4">
                  <div className="bg-primary text-primary-foreground flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full font-bold">
                    7
                  </div>
                  <div>
                    <h3 className="mb-1 text-lg font-semibold">
                      Conocimiento de María
                    </h3>
                    <p className="text-muted-foreground">Siguientes 7 días</p>
                  </div>
                </div>
                <div className="bg-primary/5 flex items-start gap-4 rounded-lg p-4">
                  <div className="bg-primary text-primary-foreground flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full font-bold">
                    7
                  </div>
                  <div>
                    <h3 className="mb-1 text-lg font-semibold">
                      Conocimiento de Jesucristo
                    </h3>
                    <p className="text-muted-foreground">Últimos 7 días</p>
                  </div>
                </div>
              </div>
            </div>

            {/* When to Consecrate */}
            <div className="space-y-6">
              <div className="mb-6 flex items-center gap-3">
                <Calendar className="text-accent h-8 w-8" />
                <h2 className="text-foreground font-serif text-4xl font-bold">
                  ¿Cuándo consagrarse?
                </h2>
              </div>
              <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                Se recomienda realizar la consagración en fiestas marianas:
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="bg-accent/5 border-accent/20 rounded-lg border p-6">
                  <div className="text-accent mb-2 font-bold">25 de marzo</div>
                  <div className="text-foreground">
                    Anunciación y Encarnación
                  </div>
                </div>
                <div className="bg-accent/5 border-accent/20 rounded-lg border p-6">
                  <div className="text-accent mb-2 font-bold">
                    8 de diciembre
                  </div>
                  <div className="text-foreground">Inmaculada Concepción</div>
                </div>
                <div className="bg-accent/5 border-accent/20 rounded-lg border p-6">
                  <div className="text-accent mb-2 font-bold">2 de febrero</div>
                  <div className="text-foreground">Presentación del Señor</div>
                </div>
                <div className="bg-accent/5 border-accent/20 rounded-lg border p-6">
                  <div className="text-accent mb-2 font-bold">28 de abril</div>
                  <div className="text-foreground">San Luis María</div>
                </div>
                <div className="bg-accent/5 border-accent/20 rounded-lg border p-6">
                  <div className="text-accent mb-2 font-bold">31 de mayo</div>
                  <div className="text-foreground">Visitación</div>
                </div>
                <div className="bg-accent/5 border-accent/20 rounded-lg border p-6">
                  <div className="text-accent mb-2 font-bold">15 de agosto</div>
                  <div className="text-foreground">Asunción</div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-8 text-center">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                <Link href="https://www.sgmontfort.org/uploads/documents/libros/bfb1f85f38badb5bdca0ccffc38810f8.pdf">
                  Descargar Libro de Preparación (PDF)
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
