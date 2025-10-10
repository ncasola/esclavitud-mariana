'use client'

import type React from 'react'

import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { PageHero } from '@/components/page-hero'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'

import { useState } from 'react'

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    email: '',
    emailConfirm: '',
    asunto: '',
    mensaje: '',
    acceptPrivacy: false,
  })

  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Limpiar mensajes anteriores
    setErrorMessage('')
    setSuccessMessage('')

    // Validar que los emails coincidan
    if (formData.email !== formData.emailConfirm) {
      setErrorMessage(
        'Los emails no coinciden. Por favor, verifica que ambos emails sean idénticos.',
      )
      return
    }

    try {
      // Crear el contenido del email
      const emailBody = `
        Nombre: ${formData.nombre}
        Apellidos: ${formData.apellidos}
        Email: ${formData.email}

        Asunto: ${formData.asunto}

        Mensaje:
        ${formData.mensaje}

        ---
        Enviado desde el formulario de contacto de Esclavitud Mariana
      `.trim()

      // Crear el mailto
      const mailtoLink = `mailto:info@esclavitudmariana.org?subject=${encodeURIComponent(formData.asunto)}&body=${encodeURIComponent(emailBody)}`

      // Abrir el cliente de email
      window.location.href = mailtoLink

      // Mostrar mensaje de éxito
      setSuccessMessage(
        'Se ha abierto tu cliente de email con el mensaje pre-rellenado. ¡Solo necesitas hacer clic en enviar!',
      )
    } catch (error) {
      console.error(error)
      setErrorMessage(
        'Ha ocurrido un error al preparar el email. Por favor, inténtalo de nuevo.',
      )
    }
  }

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <PageHero
        title="Contacto"
        description="Envíanos tus preguntas o comentarios"
      />

      {/* Contact Form */}
      <section className="py-20">
        <div className="container mx-auto max-w-2xl px-4">
          <form
            onSubmit={handleSubmit}
            className="bg-card border-border space-y-6 rounded-lg border p-8"
          >
            {/* Error Message */}
            {errorMessage && (
              <div className="bg-destructive/10 border-destructive/20 rounded-lg border p-4">
                <p className="text-destructive text-sm">{errorMessage}</p>
              </div>
            )}

            {/* Success Message */}
            {successMessage && (
              <div className="rounded-lg border border-green-200 bg-green-50 p-4">
                <p className="text-sm text-green-700">{successMessage}</p>
              </div>
            )}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre *</Label>
                <Input
                  id="nombre"
                  required
                  value={formData.nombre}
                  onChange={(e) =>
                    setFormData({ ...formData, nombre: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="apellidos">Apellidos *</Label>
                <Input
                  id="apellidos"
                  required
                  value={formData.apellidos}
                  onChange={(e) =>
                    setFormData({ ...formData, apellidos: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="emailConfirm">Confirmar Email *</Label>
              <Input
                id="emailConfirm"
                type="email"
                required
                value={formData.emailConfirm}
                onChange={(e) =>
                  setFormData({ ...formData, emailConfirm: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="asunto">Asunto *</Label>
              <Input
                id="asunto"
                required
                value={formData.asunto}
                onChange={(e) =>
                  setFormData({ ...formData, asunto: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mensaje">
                Mensaje * (máximo 2000 caracteres)
              </Label>
              <Textarea
                id="mensaje"
                required
                maxLength={2000}
                rows={6}
                value={formData.mensaje}
                onChange={(e) =>
                  setFormData({ ...formData, mensaje: e.target.value })
                }
              />
              <p className="text-muted-foreground text-right text-sm">
                {formData.mensaje.length}/2000
              </p>
            </div>

            <div className="bg-muted/50 space-y-4 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="privacy"
                  checked={formData.acceptPrivacy}
                  onCheckedChange={(checked) =>
                    setFormData({
                      ...formData,
                      acceptPrivacy: checked as boolean,
                    })
                  }
                />
                <Label
                  htmlFor="privacy"
                  className="cursor-pointer text-sm leading-relaxed"
                >
                  He leído y acepto la{' '}
                  <a
                    href="/privacidad"
                    className="text-primary hover:underline"
                  >
                    política de privacidad
                  </a>{' '}
                  *
                </Label>
              </div>
              <p className="text-muted-foreground text-xs">
                De conformidad con el Reglamento General de Protección de Datos
                (RGPD), le informamos que sus datos serán tratados de forma
                confidencial y utilizados únicamente para responder a su
                consulta.
              </p>
            </div>

            <Button
              type="submit"
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground w-full"
              disabled={!formData.acceptPrivacy}
            >
              Enviar Mensaje
            </Button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  )
}
