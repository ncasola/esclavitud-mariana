import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Scale } from 'lucide-react'

export default function AvisoLegalPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="from-primary/5 to-background relative bg-gradient-to-b pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="mb-6 flex items-center justify-center gap-3">
            <Scale className="text-primary h-12 w-12" />
            <h1 className="text-primary text-center font-serif text-5xl font-bold text-balance md:text-6xl">
              Aviso Legal y Condiciones
            </h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="space-y-8">
            <div className="bg-card border-border rounded-lg border p-6">
              <h2 className="text-foreground mb-4 font-serif text-2xl font-bold">
                Información general
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Este sitio web está dedicado a la difusión de la Esclavitud
                Mariana según la enseñanza de San Luis María Grignion de
                Montfort.
              </p>
            </div>

            <div className="bg-card border-border rounded-lg border p-6">
              <h2 className="text-foreground mb-4 font-serif text-2xl font-bold">
                Responsable del sitio
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Néstor Casola Jiménez
                <br />
                Santa Cruz de Tenerife
                <br />
                Email: info@esclavitudmariana.org
              </p>
            </div>

            <div className="bg-card border-border rounded-lg border p-6">
              <h2 className="text-foreground mb-4 font-serif text-2xl font-bold">
                Propiedad intelectual
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Todos los contenidos de este sitio web, incluyendo textos,
                imágenes y diseño, están protegidos por derechos de propiedad
                intelectual. Queda prohibida su reproducción total o parcial sin
                autorización expresa del responsable.
              </p>
            </div>

            <div className="bg-card border-border rounded-lg border p-6">
              <h2 className="text-foreground mb-4 font-serif text-2xl font-bold">
                Uso del sitio
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                El usuario se compromete a hacer un uso adecuado de los
                contenidos y servicios ofrecidos en este sitio web, de
                conformidad con la ley y las buenas costumbres.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
