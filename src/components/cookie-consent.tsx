'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      setShowBanner(true)
    }
  }, [])

  const acceptAll = () => {
    localStorage.setItem('cookie-consent', 'all')
    setShowBanner(false)
  }

  const acceptNecessary = () => {
    localStorage.setItem('cookie-consent', 'necessary')
    setShowBanner(false)
  }

  if (!showBanner) return null

  return (
    <div className="bg-card/95 border-border fixed right-0 bottom-0 left-0 z-50 border-t p-4 shadow-xl backdrop-blur-sm">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="flex-1">
            <h3 className="text-primary mb-2 font-serif text-xl font-bold">
              Uso de Cookies
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Este sitio web utiliza cookies para mejorar su experiencia de
              navegación. Las cookies necesarias son esenciales para el
              funcionamiento básico del sitio.{' '}
              <Link href="/cookies" className="text-primary hover:underline">
                Más información
              </Link>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={acceptNecessary}
              variant="outline"
              size="sm"
              className="bg-transparent"
            >
              Solo necesarias
            </Button>
            <Button
              onClick={acceptAll}
              size="sm"
              className="bg-primary hover:bg-accent"
            >
              Aceptar todas
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
