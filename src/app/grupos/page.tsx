import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { Users, BookOpen, Heart, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function GruposPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <PageHero
        title="Grupos Esclavitud Mariana"
        description="Grupos de Esclavitud Mariana de Amor (GEM)"
      />

      {/* Content */}
      <section className="py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="space-y-16">
            {/* Manual */}
            <div className="space-y-6">
              <div className="mb-6 flex items-center gap-3">
                <BookOpen className="text-accent h-8 w-8" />
                <h2 className="text-foreground font-serif text-4xl font-bold">
                  Manual de los grupos
                </h2>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Quienes deseen comenzar un grupo pueden ponerse en contacto con
                la Fundación Montfort y solicitar un ejemplar del manual de los
                Grupos de Esclavitud Mariana de amor.
              </p>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link
                  href="https://www.sgmontfort.org/es/show/contactar"
                  className="flex items-center"
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Solicitar Manual
                </Link>
              </Button>
            </div>

            {/* What is GEM */}
            <div className="bg-card border-border space-y-6 rounded-lg border p-8">
              <div className="mb-6 flex items-center gap-3">
                <Users className="text-accent h-8 w-8" />
                <h2 className="text-foreground font-serif text-4xl font-bold">
                  ¿Qué es un GEM?
                </h2>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed">
                &quot;GEM&quot; son las siglas de Grupo de Esclavitud Mariana.
                Se trata de grupos de personas que se reúnen para profundizar en
                la espiritualidad montfortiana.
              </p>
            </div>

            {/* Group Size */}
            <div className="space-y-6">
              <h2 className="text-foreground font-serif text-4xl font-bold">
                Tamaño de los grupos
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                El número mínimo recomendado es de tres personas, y se aconseja
                no superar los doce miembros. Si el grupo se hace grande
                conviene dividirlo. Se recomienda la presencia de un consiliario
                (sacerdote) para pedir consejo cuando sea necesario.
              </p>
              <div className="bg-primary/5 flex items-center gap-8 rounded-lg p-6">
                <div className="text-center">
                  <div className="text-primary mb-2 text-4xl font-bold">3</div>
                  <div className="text-muted-foreground text-sm">Mínimo</div>
                </div>
                <div className="bg-border h-12 w-px"></div>
                <div className="text-center">
                  <div className="text-primary mb-2 text-4xl font-bold">12</div>
                  <div className="text-muted-foreground text-sm">Máximo</div>
                </div>
              </div>
            </div>

            {/* Objectives */}
            <div className="space-y-6">
              <div className="mb-6 flex items-center gap-3">
                <Heart className="text-accent h-8 w-8" />
                <h2 className="text-foreground font-serif text-4xl font-bold">
                  Objetivos del grupo
                </h2>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Los grupos buscan un conocimiento y vivencia profundos de la
                esclavitud mariana para vivir por, con, en y para María,
                alcanzando así la unión con Cristo y la santidad.
              </p>
            </div>

            {/* Who Teaches */}
            <div className="bg-accent/5 border-accent/20 space-y-6 rounded-lg border p-8">
              <h2 className="text-foreground font-serif text-4xl font-bold">
                Quién enseña
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                El Espíritu Santo es el principal maestro: las reuniones se
                basan en la oración, la lectura reposada de los escritos de
                Montfort, el silencio meditativo y la comunicación sencilla de
                lo que el Espíritu suscita.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
