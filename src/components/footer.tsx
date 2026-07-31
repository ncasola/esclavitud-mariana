import { ExternalLink, Heart } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-8">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 grid gap-8 md:grid-cols-3">
            <div>
              <div className="mb-4 flex flex-col items-center gap-3 sm:flex-row sm:items-start">
                <div className="flex-shrink-0 rounded-lg bg-white p-2 shadow-sm">
                  <Image
                    src="/logo_sin_texto.png"
                    alt="Esclavitud Mariana"
                    width={100}
                    height={100}
                    className="h-16 w-16 object-contain sm:h-20 sm:w-20"
                  />
                </div>
                <div className="flex flex-col text-center sm:text-left">
                  <h3 className="font-serif text-lg font-bold sm:text-xl">
                    Esclavitud Mariana
                  </h3>
                  <p className="text-primary-foreground/80 text-sm leading-relaxed">
                    Viviendo la perfecta devoción a María según San Luis María
                    de Montfort
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2 space-y-2">
                <Link
                  href="https://www.facebook.com/esclavitudsantamaria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary-foreground inline-flex items-center gap-2 transition-colors"
                >
                  <ExternalLink className="h-5 w-5" aria-hidden="true" />
                  <span className="text-sm">Síguenos en Facebook</span>
                </Link>
                <Link
                  href="https://x.com/EsclavitudM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary-foreground inline-flex items-center gap-2 transition-colors"
                >
                  <ExternalLink className="h-5 w-5" aria-hidden="true" />
                  <span className="text-sm">Síguenos en X</span>
                </Link>
              </div>
            </div>

            <div>
              <h4 className="mb-4 font-semibold">Enlaces</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="/que-es"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    ¿Qué es la Esclavitud Mariana?
                  </Link>
                </li>
                <li>
                  <Link
                    href="/consagracion"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    Consagración Total
                  </Link>
                </li>
                <li>
                  <Link
                    href="/grupos"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    Grupos Esclavitud Mariana
                  </Link>
                </li>
                <li>
                  <Link
                    href="/libros"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    Libros de San Luis de Montfort
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contacto"
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-semibold">Oración</h4>
              <p className="text-primary-foreground/80 text-sm leading-relaxed italic">
                &quot;Totus Tuus ego sum, et omnia mea Tua sunt. Accipio Te in
                mea omnia. Praebe mihi cor Tuum, Maria.&quot;
              </p>
              <p className="text-primary-foreground/60 mt-2 text-xs">
                (Todo tuyo soy, y todo lo mío es tuyo)
              </p>
            </div>
          </div>

          <div className="border-primary-foreground/20 border-t pt-8">
            <div className="mb-4 flex flex-wrap justify-center gap-4 text-sm">
              <Link
                href="/privacidad"
                className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                Política de Privacidad
              </Link>
              <span className="text-primary-foreground/40">|</span>
              <Link
                href="/cookies"
                className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                Política de Cookies
              </Link>
              <span className="text-primary-foreground/40">|</span>
              <Link
                href="/aviso-legal"
                className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                Aviso Legal
              </Link>
            </div>

            <div className="text-center">
              <p className="text-primary-foreground/70 flex items-center justify-center gap-2 text-sm">
                Hecho con <Heart className="h-4 w-4 fill-current" /> para la
                mayor gloria de Dios y de María
              </p>
              <p className="text-primary-foreground/50 mt-2 text-xs">
                © {new Date().getFullYear()} Esclavitud Mariana. Ad Jesum per
                Mariam.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
