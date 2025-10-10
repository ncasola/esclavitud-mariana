'use client'

import { X, Download, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'

interface BookModalProps {
  book: {
    title: string
    description: string
    image: string
    pdfUrl: string
    amazonUrl: string
  }
  onClose: () => void
}

export function BookModal({ book, onClose }: BookModalProps) {
  // Cerrar modal con tecla Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  // Prevenir scroll del body cuando el modal está abierto
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  return (
    <div className="animate-in fade-in fixed inset-0 z-50 flex items-center justify-center p-4 duration-200">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
        role="button"
        tabIndex={0}
        aria-label="Cerrar modal"
      />

      {/* Modal */}
      <div className="bg-card border-border/50 animate-in zoom-in-95 relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border shadow-2xl duration-200">
        {/* Header con botón cerrar */}
        <div className="absolute top-4 right-4 z-10">
          <Button
            onClick={onClose}
            variant="ghost"
            size="icon"
            className="bg-background/80 hover:bg-background rounded-full backdrop-blur-sm"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Contenido scrolleable */}
        <div className="max-h-[90vh] overflow-y-auto">
          <div className="grid gap-8 p-8 md:grid-cols-5">
            {/* Portada del libro */}
            <div className="md:col-span-2">
              <div className="sticky top-0">
                <div className="border-border/50 relative aspect-[3/4] overflow-hidden rounded-lg border shadow-xl">
                  <Image
                    src={book.image || '/placeholder.svg'}
                    alt={book.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Información del libro */}
            <div className="space-y-6 md:col-span-3">
              <div>
                <h2 className="text-foreground mb-2 font-serif text-3xl font-bold text-balance">
                  {book.title}
                </h2>
                <p className="text-muted-foreground text-sm">
                  San Luis María Grignion de Montfort
                </p>
              </div>

              <div className="prose prose-sm max-w-none">
                <h3 className="text-foreground mb-3 font-serif text-xl font-semibold">
                  Descripción
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {book.description}
                </p>
              </div>

              {/* Botones de acción */}
              <div className="flex flex-col gap-3 pt-4 sm:flex-row">
                <Button
                  asChild
                  className="bg-accent hover:bg-accent/90 text-accent-foreground flex-1"
                >
                  <a href={book.pdfUrl} download>
                    <Download className="mr-2 h-4 w-4" />
                    Descargar PDF
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-accent/30 hover:bg-accent/10 flex-1 bg-transparent"
                >
                  <a
                    href={book.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Ver en Amazon
                  </a>
                </Button>
              </div>

              {/* Información adicional */}
              <div className="border-border/50 border-t pt-6">
                <h3 className="text-foreground mb-3 font-serif text-lg font-semibold">
                  Sobre el autor
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  San Luis María Grignion de Montfort (1673-1716) fue un
                  sacerdote francés y fundador de congregaciones religiosas. Es
                  conocido especialmente por su profunda devoción a la Santísima
                  Virgen María y por haber desarrollado la doctrina de la
                  consagración total a Jesús por María. Fue canonizado por el
                  Papa Pío XII en 1947.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
