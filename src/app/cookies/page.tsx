import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Cookie } from 'lucide-react'

export default function CookiesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="from-primary/5 to-background relative bg-gradient-to-b pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="mb-6 flex items-center justify-center gap-3">
            <Cookie className="text-primary h-12 w-12" />
            <h1 className="text-primary text-center font-serif text-5xl font-bold text-balance md:text-6xl">
              Política de Cookies
            </h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="space-y-8">
            <p className="text-muted-foreground text-lg leading-relaxed">
              Este sitio web utiliza cookies para mejorar la experiencia del
              usuario y garantizar el correcto funcionamiento de la página.
            </p>

            <div className="bg-card border-border rounded-lg border p-6">
              <h2 className="text-foreground mb-4 font-serif text-2xl font-bold">
                ¿Qué son las cookies?
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Las cookies son pequeños archivos de texto que se almacenan en
                su dispositivo cuando visita un sitio web. Permiten que el sitio
                recuerde sus acciones y preferencias durante un período de
                tiempo.
              </p>
            </div>

            <div className="bg-card border-border rounded-lg border p-6">
              <h2 className="text-foreground mb-4 font-serif text-2xl font-bold">
                Tipos de cookies utilizadas
              </h2>
              <ul className="text-muted-foreground space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>
                    <strong>Cookies técnicas:</strong> Necesarias para el
                    funcionamiento básico del sitio web.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>
                    <strong>Cookies de preferencias:</strong> Permiten recordar
                    sus preferencias de navegación.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>
                    <strong>Cookies analíticas:</strong> Ayudan a entender cómo
                    los visitantes interactúan con el sitio.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-card border-border rounded-lg border p-6">
              <h2 className="text-foreground mb-4 font-serif text-2xl font-bold">
                Control de cookies
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Puede controlar y/o eliminar las cookies según desee. Puede
                eliminar todas las cookies que ya están en su dispositivo y
                puede configurar la mayoría de los navegadores para evitar que
                se coloquen. Sin embargo, si hace esto, es posible que tenga que
                ajustar manualmente algunas preferencias cada vez que visite un
                sitio.
              </p>
            </div>

            <div className="bg-primary/5 border-primary/20 rounded-lg border p-6">
              <p className="text-muted-foreground leading-relaxed">
                Para más información sobre cómo gestionamos sus datos
                personales, consulte nuestra{' '}
                <a
                  href="/privacidad"
                  className="text-primary font-semibold hover:underline"
                >
                  Política de Privacidad
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
