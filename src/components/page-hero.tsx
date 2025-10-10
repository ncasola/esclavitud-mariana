import Image from 'next/image'

interface PageHeroProps {
  title: string
  description: string
  backgroundImage?: string
}

export function PageHero({
  title,
  description,
  backgroundImage,
}: PageHeroProps) {
  const images = ['fondo1.jpg', 'fondo2.jpg']
  const backgroundImageUrl =
    backgroundImage || images[Math.floor(Math.random() * images.length)]
  return (
    <section className="from-primary/5 via-primary/10 to-primary/5 relative overflow-hidden bg-gradient-to-b pt-32 pb-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImageUrl}
          alt=""
          className="h-full w-full object-cover opacity-10"
          width={1000}
          height={1000}
        />
        <div className="from-primary/15 via-primary/20 to-primary/15 absolute inset-0 bg-gradient-to-b" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pb-16">
        <h1 className="text-primary mb-6 text-center font-serif text-5xl font-bold text-balance md:text-6xl">
          {title}
        </h1>
        <p className="mx-auto max-w-3xl text-center text-xl text-pretty">
          {description}
        </p>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 z-20 w-full leading-[0]">
        <svg
          className="relative block h-[40px] w-full md:h-[60px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z"
            fill="#fafaf9"
          />
        </svg>
      </div>
    </section>
  )
}
