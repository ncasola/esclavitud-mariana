import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Shield } from 'lucide-react'

export default function PrivacidadPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="from-primary/5 to-background relative bg-gradient-to-b pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="mb-6 flex items-center justify-center gap-3">
            <Shield className="text-primary h-12 w-12" />
            <h1 className="text-primary text-center font-serif text-5xl font-bold text-balance md:text-6xl">
              Política de Privacidad
            </h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="prose prose-lg max-w-none space-y-8">
            <p className="text-muted-foreground text-lg leading-relaxed">
              El administrador del sitio (Néstor Casola Jiménez) cumple la Ley
              Orgánica 15/1999 de Protección de Datos y el Reglamento General de
              Protección de Datos (RGPD).
            </p>

            <div className="space-y-6">
              <div className="bg-card border-border rounded-lg border p-6">
                <h2 className="text-foreground mb-4 font-serif text-2xl font-bold">
                  Uso de datos personales
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Los datos personales introducidos en los formularios se
                  utilizan exclusivamente para la gestión administrativa,
                  técnica y comercial del sitio y no se ceden a terceros sin
                  consentimiento expreso.
                </p>
              </div>

              <div className="bg-card border-border rounded-lg border p-6">
                <h2 className="text-foreground mb-4 font-serif text-2xl font-bold">
                  Cancelación de datos
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  El administrador cancelará los datos cuando hayan dejado de
                  ser necesarios para la finalidad para la que fueron recogidos.
                </p>
              </div>

              <div className="bg-card border-border rounded-lg border p-6">
                <h2 className="text-foreground mb-4 font-serif text-2xl font-bold">
                  Cesión de datos
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  El administrador podrá ceder datos solo cuando sea necesario
                  para prestar servicios contratados, y solo a entidades
                  estrechamente vinculadas a dichos servicios o a profesionales
                  que colaboren en temas económicos, administrativos, legales,
                  fiscales o financieros.
                </p>
              </div>

              <div className="bg-card border-border rounded-lg border p-6">
                <h2 className="text-foreground mb-4 font-serif text-2xl font-bold">
                  Acceso controlado
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  El acceso a los datos por parte del personal autorizado se
                  realiza de forma jerárquica y controlada.
                </p>
              </div>

              <div className="bg-card border-border rounded-lg border p-6">
                <h2 className="text-foreground mb-4 font-serif text-2xl font-bold">
                  Derechos del usuario
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  El usuario puede ejercitar en cualquier momento sus derechos
                  de acceso, rectificación, cancelación y oposición dirigiéndose
                  al administrador.
                </p>
              </div>

              <div className="bg-card border-border rounded-lg border p-6">
                <h2 className="text-foreground mb-4 font-serif text-2xl font-bold">
                  Seguridad
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  La transmisión de datos se realiza mediante conexión segura
                  encriptada. No obstante, el administrador no garantiza que
                  terceros no autorizados no puedan acceder a la información
                  mediante ataques.
                </p>
              </div>

              <div className="bg-card border-border rounded-lg border p-6">
                <h2 className="text-foreground mb-4 font-serif text-2xl font-bold">
                  Veracidad de la información
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  La información facilitada por el usuario debe ser veraz. El
                  usuario es responsable de mantenerla actualizada y de los
                  perjuicios que cause por declaraciones falsas o inexactas.
                </p>
              </div>

              <div className="bg-card border-border rounded-lg border p-6">
                <h2 className="text-foreground mb-4 font-serif text-2xl font-bold">
                  Propiedad intelectual
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Se prohíbe la reproducción total o parcial de los contenidos o
                  software del sitio sin consentimiento escrito del
                  administrador.
                </p>
              </div>
            </div>

            <div className="bg-primary/5 border-primary/20 mt-12 rounded-lg border p-6">
              <h2 className="text-foreground mb-4 font-serif text-2xl font-bold">
                Datos de contacto
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Para cuestiones relacionadas con la política de privacidad:
                <br />
                Email:{' '}
                <a
                  href="mailto:info@esclavitudmariana.org"
                  className="text-primary hover:underline"
                >
                  info@esclavitudmariana.org
                </a>
                <br />
                Responsable: Néstor Casola Jiménez
                <br />
                Ubicación: Santa Cruz de Tenerife
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
