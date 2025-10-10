'use client'

import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { BookModal } from '@/components/book-modal'

import { Info, Grid3x3, List, Download, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { useIsMobile } from '@/hooks/use-mobile'
import { Button } from '@/components/ui/button'

const books = [
  {
    title: 'Preparación a la Consagración A Jesús por María',
    excerpt:
      'Y cuanto más se consagre un alma a María, tanto más se unirá a Jesucristo.',
    description:
      'Este libro contiene el método completo de preparación para la Consagración Total a Jesucristo por las manos de María. Durante 33 días, el alma se prepara mediante ejercicios espirituales, oraciones y meditaciones para entregarse completamente a Jesús por medio de María. Es una guía práctica e indispensable para vivir la esclavitud mariana.',
    image: '/preparacion-consagracion-jesus-maria.jpg',
    slug: 'preparacion-consagracion-jesus-maria',
    pdfUrl:
      'https://www.sgmontfort.org/uploads/documents/libros/6aa214098982ea2dedefe136cfdf38ee.pdf',
    amazonUrl: 'https://www.amazon.es/s?k=preparacion+consagracion+montfort',
  },
  {
    title: 'Librito infantil 1 - San Luis María Grignion de Montfort',
    excerpt: 'Introducción a la espiritualidad montfortiana para niños.',
    description:
      'Una obra especialmente diseñada para introducir a los niños en la espiritualidad de San Luis María de Montfort de manera sencilla y atractiva. Contiene historias, oraciones y enseñanzas adaptadas para los más pequeños de la familia.',
    image: '/librito-infantil-montfort.png',
    slug: 'librito-infantil-montfort',
    pdfUrl:
      'https://www.sgmontfort.org/uploads/documents/libros/49b1f4649bfc41e35b778ef7c3e78936.pdf',
    amazonUrl: 'https://www.amazon.es/s?k=librito+infantil+montfort',
  },
  {
    title: 'El Secreto admirable del Santísimo Rosario',
    excerpt:
      'A ustedes, pobres pecadores, uno más pecador todavía, les ofrece la rosa enrojecida con la sangre de Jesucristo.',
    description:
      'En esta obra, San Luis María de Montfort nos revela los secretos y maravillas del Santo Rosario. Explica cómo esta devoción mariana es un arma poderosa contra el mal y un camino seguro hacia la santidad. El santo nos enseña a rezar el Rosario con devoción y nos muestra los frutos espirituales que produce en el alma.',
    image: '/secreto-rosario.jpg',
    slug: 'secreto-rosario',
    pdfUrl:
      'https://www.sgmontfort.org/uploads/documents/libros/2fc4c0db7cd66cf12d3fb891b0585004.pdf',
    amazonUrl: 'https://www.amazon.es/s?k=secreto+admirable+rosario+montfort',
  },
  {
    title: 'Preparación para la Consagración Total',
    excerpt: 'El camino más seguro para entregarse completamente a María.',
    description:
      'Una guía detallada para preparar la consagración total a María según el método de San Luis María de Montfort. Incluye ejercicios espirituales, meditaciones y oraciones específicas para cada día de preparación.',
    image: '/preparacion-consagracion-total.jpg',
    slug: 'preparacion-consagracion-total',
    publishDate: '1842',
    pages: '160',
    pdfUrl:
      'https://www.sgmontfort.org/uploads/documents/libros/bfb1f85f38badb5bdca0ccffc38810f8.pdf',
    amazonUrl:
      'https://www.amazon.es/s?k=preparacion+consagracion+total+montfort',
  },
  {
    title: 'Amor a la Sabiduría Eterna',
    excerpt:
      '¡Son tantas vuestras bellezas y vuestras dulzuras; me habéis preservado de tantos males!',
    description:
      'Una obra maestra de teología espiritual donde San Luis María contempla a Cristo como la Sabiduría Eterna encarnada. El santo nos invita a conocer, amar y seguir a Jesucristo, la Sabiduría divina hecha hombre. Es un canto de amor a Cristo y una profunda meditación sobre el misterio de la Encarnación.',
    image: '/sabiduria-eterna.jpg',
    slug: 'sabiduria-eterna',
    pdfUrl:
      'https://www.sgmontfort.org/uploads/documents/libros/2267e2df322b2d20b584359bb909be80.pdf',
    amazonUrl: 'https://www.amazon.es/s?k=amor+sabiduria+eterna+montfort',
  },
  {
    title: 'Tratado de la Verdadera Devoción',
    excerpt:
      'El camino más fácil, corto, perfecto y seguro para llegar a la unión con Jesucristo.',
    description:
      'La obra cumbre de San Luis María de Montfort. En este tratado, el santo expone de manera magistral la doctrina de la verdadera devoción a María como el medio más perfecto para llegar a Cristo. Explica la naturaleza de la consagración mariana, sus fundamentos bíblicos y teológicos, y los frutos que produce en el alma. Es considerado uno de los libros marianos más importantes de la historia de la Iglesia.',
    image: '/verdadera-devocion.jpg',
    slug: 'verdadera-devocion',
    pdfUrl:
      'https://www.sgmontfort.org/uploads/documents/libros/0eba757c2edf055b00ed327e435efac9.pdf',
    amazonUrl: 'https://www.amazon.es/s?k=tratado+verdadera+devocion+montfort',
  },
  {
    title: 'El Secreto de María',
    excerpt:
      'Un resumen práctico y conciso de la Verdadera Devoción a la Santísima Virgen.',
    description:
      "Este pequeño libro es un compendio del Tratado de la Verdadera Devoción. San Luis María nos presenta de forma breve y práctica el 'secreto' para alcanzar la santidad: la consagración total a Jesús por María. Es una obra perfecta para iniciarse en la espiritualidad montfortiana y para renovar constantemente la consagración.",
    image: '/secreto-maria.jpg',
    slug: 'secreto-maria',
    pdfUrl:
      'https://www.sgmontfort.org/uploads/documents/libros/b170638438e446b1ca20299c639a608f.pdf',
    amazonUrl: 'https://www.amazon.es/s?k=secreto+maria+montfort',
  },
]

export default function LibrosPage() {
  const [selectedBook, setSelectedBook] = useState<(typeof books)[0] | null>(
    null,
  )
  const isMobile = useIsMobile()
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  // Establecer modo por defecto según el dispositivo
  useEffect(() => {
    setViewMode(isMobile ? 'list' : 'grid')
  }, [isMobile])

  return (
    <main className="min-h-screen">
      <Navigation />

      <PageHero
        title="Libros de San Luis de Montfort"
        description="Descarga gratuita en PDF de las obras del santo"
      />

      <section className="from-background to-primary/5 bg-gradient-to-b py-20">
        <div className="container mx-auto px-4">
          {/* Switcher de visualización */}
          <div className="mx-auto mb-8 flex max-w-7xl justify-end">
            <div className="bg-card border-border/50 inline-flex items-center gap-1 rounded-lg border p-1 shadow-sm">
              <button
                onClick={() => setViewMode('grid')}
                className={`rounded-md p-2.5 transition-all duration-200 ${
                  viewMode === 'grid'
                    ? 'bg-accent text-accent-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/10'
                }`}
                aria-label="Vista en cuadrícula"
              >
                <Grid3x3 className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`rounded-md p-2.5 transition-all duration-200 ${
                  viewMode === 'list'
                    ? 'bg-accent text-accent-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent/10'
                }`}
                aria-label="Vista en lista"
              >
                <List className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Vista en cuadrícula (grid) */}
          {viewMode === 'grid' && (
            <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-4">
              {books.map((book) => (
                <div
                  key={book.slug}
                  className="group bg-card border-border/50 hover:border-accent/50 overflow-hidden rounded-xl border transition-all duration-300 hover:shadow-2xl"
                >
                  <div className="from-primary/10 to-accent/10 relative aspect-[3/4] overflow-hidden bg-gradient-to-br">
                    <Image
                      src={book.image || '/placeholder.svg'}
                      alt={book.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>

                  <div className="space-y-4 p-6">
                    <h3 className="text-foreground line-clamp-2 min-h-[3.5rem] font-serif text-xl leading-tight font-bold text-balance">
                      {book.title}
                    </h3>
                    <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">
                      {book.excerpt}
                    </p>

                    <Button
                      onClick={() => setSelectedBook(book)}
                      variant="outline"
                      className="border-accent/30 hover:bg-accent hover:text-accent-foreground w-full transition-colors"
                    >
                      <Info className="mr-2 h-4 w-4" />
                      Más información
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Vista en lista compacta */}
          {viewMode === 'list' && (
            <div className="mx-auto max-w-5xl space-y-4">
              {books.map((book) => (
                <div
                  key={book.slug}
                  className="group bg-card border-border/50 hover:border-accent/50 overflow-hidden rounded-xl border transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex gap-3 p-3 sm:gap-4 sm:p-4">
                    {/* Miniatura */}
                    <div className="from-primary/10 to-accent/10 relative aspect-[2/3] w-20 flex-shrink-0 overflow-hidden rounded-lg bg-gradient-to-br sm:w-32">
                      <Image
                        src={book.image || '/placeholder.svg'}
                        alt={book.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Contenido */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 sm:gap-3">
                      <div>
                        <h3 className="text-foreground mb-1 font-serif text-base leading-tight font-bold text-balance sm:mb-2 sm:text-lg md:text-xl">
                          {book.title}
                        </h3>
                        <p className="text-muted-foreground mb-2 line-clamp-2 text-xs leading-relaxed sm:mb-3 sm:text-sm">
                          {book.excerpt}
                        </p>
                        <p className="text-muted-foreground mb-2 line-clamp-2 text-xs leading-relaxed sm:mb-3 sm:text-sm">
                          {book.description}
                        </p>
                      </div>

                      {/* Botones de acción */}
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        <Button
                          onClick={() => setSelectedBook(book)}
                          variant="outline"
                          size="sm"
                          className="border-accent/30 hover:bg-accent hover:text-accent-foreground text-xs transition-colors sm:text-sm"
                        >
                          <Info className="mr-1 h-3 w-3 sm:mr-1.5 sm:h-3.5 sm:w-3.5" />
                          Más info
                        </Button>
                        <Button
                          asChild
                          size="sm"
                          variant="ghost"
                          className="hover:bg-accent/10 text-xs sm:text-sm"
                        >
                          <a href={book.pdfUrl} download>
                            <Download className="mr-1 h-3 w-3 sm:mr-1.5 sm:h-3.5 sm:w-3.5" />
                            PDF
                          </a>
                        </Button>
                        <Button
                          asChild
                          size="sm"
                          variant="ghost"
                          className="hover:bg-accent/10 text-xs sm:text-sm"
                        >
                          <a
                            href={book.amazonUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="mr-1 h-3 w-3 sm:mr-1.5 sm:h-3.5 sm:w-3.5" />
                            Amazon
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {selectedBook && (
        <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}

      <Footer />
    </main>
  )
}
