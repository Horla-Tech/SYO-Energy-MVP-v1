"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, X, ChevronLeft, ChevronRight, ZoomIn, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { projects } from "@/components/gallery-section"

const categories = ["All", "Solar", "Backup Power", "Electrical", "Smart Tech"]

function AnimatedCounter({ 
  value, 
  suffix = "", 
  duration = 2000 
}: { 
  value: number
  suffix?: string
  duration?: number 
}) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          
          const startTime = Date.now()
          const animate = () => {
            const elapsed = Date.now() - startTime
            const progress = Math.min(elapsed / duration, 1)
            const easeOutQuart = 1 - Math.pow(1 - progress, 4)
            setCount(Math.floor(easeOutQuart * value))
            
            if (progress < 1) {
              requestAnimationFrame(animate)
            } else {
              setCount(value)
            }
          }
          
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [value, duration, hasAnimated])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === selectedCategory)

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
  }

  const nextLightbox = () => {
    setLightboxIndex((prev) => (prev + 1) % filteredProjects.length)
  }

  const prevLightbox = () => {
    setLightboxIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length)
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return
      if (e.key === "Escape") closeLightbox()
      if (e.key === "ArrowRight") nextLightbox()
      if (e.key === "ArrowLeft") prevLightbox()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [lightboxOpen, filteredProjects.length])

  return (
    <>
      <main className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link 
              href="/"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Home</span>
            </Link>
            
            <Link href="/" className="font-serif text-xl font-semibold">
              SYO<span className="text-accent">.</span>
            </Link>
          </div>
        </header>

        {/* Hero Section */}
        <section className="py-16 lg:py-24 border-b border-border">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-accent uppercase tracking-wider">Our Portfolio</p>
              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight">
                Our completed projects
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Browse through our portfolio of solar installations, backup power systems, 
                electrical work, and smart home integrations across Lagos and Nigeria.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-12 flex flex-wrap gap-12">
              <div>
                <p className="text-4xl lg:text-5xl font-serif font-medium">
                  <AnimatedCounter value={2} suffix="+" />
                </p>
                <p className="mt-1 text-muted-foreground">Years Experience</p>
              </div>
              <div>
                <p className="text-4xl lg:text-5xl font-serif font-medium">
                  <AnimatedCounter value={76} />
                </p>
                <p className="mt-1 text-muted-foreground">Projects Completed</p>
              </div>
              <div>
                <p className="text-4xl lg:text-5xl font-serif font-medium">
                  <AnimatedCounter value={98} suffix="%" />
                </p>
                <p className="mt-1 text-muted-foreground">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 border-b border-border sticky top-16 z-30 bg-background/80 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
              <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === category
                      ? "bg-accent text-accent-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, index) => (
                <button
                  key={project.id}
                  onClick={() => openLightbox(index)}
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-muted text-left"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Zoom Icon */}
                  <div className="absolute top-4 right-4 p-2 rounded-full bg-white/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-5 h-5 text-white" />
                  </div>
                  
                  {/* Content */}
                  <div className="absolute inset-x-0 bottom-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <span className="inline-block px-3 py-1 text-xs font-medium bg-accent text-accent-foreground rounded-full mb-2">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                    <p className="text-white/70 text-sm mt-1">{project.location}</p>
                  </div>

                  {/* Always visible category badge */}
                  <div className="absolute top-4 left-4 group-hover:opacity-0 transition-opacity">
                    <span className="inline-block px-3 py-1 text-xs font-medium bg-white/90 text-foreground rounded-full">
                      {project.category}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-16">
                <p className="text-muted-foreground">No projects found in this category.</p>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-24 bg-foreground text-background">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-serif font-medium">
              Want to see your project here?
            </h2>
            <p className="mt-4 text-lg opacity-80 max-w-2xl mx-auto">
              Let us design and install a reliable energy system for your home or business.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="secondary"
                asChild
              >
                <Link href="/#contact">Book Free Inspection</Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-background/30 text-background hover:bg-background/10"
                asChild
              >
                <a 
                  href="https://wa.me/2348064263647?text=Hello%2C%20I%27m%20interested%20in%20your%20energy%20solutions"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      {lightboxOpen && filteredProjects[lightboxIndex] && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Navigation */}
          <button
            onClick={(e) => { e.stopPropagation(); prevLightbox(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-8 h-8 text-white" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); nextLightbox(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-8 h-8 text-white" />
          </button>

          {/* Image */}
          <div 
            className="relative w-full max-w-5xl h-[80vh] mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filteredProjects[lightboxIndex].image}
              alt={filteredProjects[lightboxIndex].title}
              fill
              className="object-contain"
            />
            
            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
              <span className="inline-block px-3 py-1 text-xs font-medium bg-accent text-accent-foreground rounded-full mb-3">
                {filteredProjects[lightboxIndex].category}
              </span>
              <h3 className="text-2xl font-serif font-medium text-white">
                {filteredProjects[lightboxIndex].title}
              </h3>
              <p className="text-white/70 mt-1">{filteredProjects[lightboxIndex].location}</p>
            </div>
          </div>

          {/* Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/60 text-sm">
            <span className="text-white">{lightboxIndex + 1}</span>
            <span className="mx-2">/</span>
            <span>{filteredProjects.length}</span>
          </div>
        </div>
      )}
    </>
  )
}
