"use client"

import Image from "next/image"
import Link from "next/link"
import { PageHeader } from "@/components/page-header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Sun, Battery, Cable, Smartphone, CheckCircle, ArrowRight } from "lucide-react"

const services = [
  {
    id: "solar",
    icon: Sun,
    title: "Solar Installation",
    tagline: "Harness the power of the sun",
    description: "Complete solar panel installation for residential and commercial properties. We handle everything from site assessment to final commissioning.",
    features: [
      "High-efficiency monocrystalline panels",
      "Professional roof or ground mounting",
      "Inverter installation and configuration",
      "Net metering setup where available",
      "System monitoring integration",
      "Full warranty coverage",
    ],
    image: "/gallery/solar-residential.jpg",
  },
  {
    id: "backup",
    icon: Battery,
    title: "Backup Power Systems",
    tagline: "Never be in the dark again",
    description: "Reliable inverter and battery systems that keep your home or business running during outages. Say goodbye to generators forever.",
    features: [
      "Premium lithium or tubular batteries",
      "Pure sine wave inverters",
      "Automatic changeover systems",
      "Load management optimization",
      "Expandable configurations",
      "Remote monitoring options",
    ],
    image: "/gallery/backup-commercial.jpg",
  },
  {
    id: "electrical",
    icon: Cable,
    title: "Electrical Wiring",
    tagline: "Safe and efficient power distribution",
    description: "Professional electrical installation and rewiring services. We ensure your property meets safety standards with clean, organized wiring.",
    features: [
      "New building wiring",
      "Rewiring and upgrades",
      "Distribution board installation",
      "Safety inspections",
      "Earthing and surge protection",
      "Compliance certification",
    ],
    image: "/gallery/electrical-office.jpg",
  },
  {
    id: "smart",
    icon: Smartphone,
    title: "Smart Home Integration",
    tagline: "Control your energy intelligently",
    description: "Modern energy management systems that give you complete control. Monitor consumption, automate devices, and optimize usage from your phone.",
    features: [
      "Energy monitoring dashboards",
      "Smart switches and outlets",
      "Automated load scheduling",
      "Mobile app control",
      "Voice assistant integration",
      "Usage analytics and reports",
    ],
    image: "/gallery/smart-home.jpg",
  },
]

const process = [
  { step: "01", title: "Consultation", description: "We discuss your needs and assess your property." },
  { step: "02", title: "Design", description: "Custom system design with detailed proposal." },
  { step: "03", title: "Installation", description: "Professional installation by certified team." },
  { step: "04", title: "Support", description: "Ongoing maintenance and 24/7 support." },
]

export default function ServicesPage() {
  return (
    <>
      <PageHeader />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-accent uppercase tracking-wider">Our Services</p>
              <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight text-balance">
                Complete energy solutions for every need
              </h1>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                From solar panels to smart home systems, we provide end-to-end energy solutions 
                that are designed, installed, and maintained by our expert team.
              </p>
            </div>
          </div>
        </section>

        {/* Services List */}
        {services.map((service, index) => (
          <section 
            key={service.id} 
            id={service.id}
            className={`py-12 lg:py-16 ${index % 2 === 1 ? "bg-secondary/50" : ""}`}
          >
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className={`grid lg:grid-cols-2 gap-10 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <service.icon className="w-5 h-5 text-accent" />
                    </div>
                    <span className="text-sm font-medium text-accent uppercase tracking-wider">{service.tagline}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium tracking-tight">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="mt-6 grid sm:grid-cols-2 gap-3">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <Button asChild>
                      <Link href="/contact">
                        Get a Quote
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </div>
                
                <div className={`relative aspect-[4/3] rounded-xl overflow-hidden ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* Process Section */}
        <section className="py-12 lg:py-16 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <p className="text-sm font-medium text-accent uppercase tracking-wider">Our Process</p>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-serif font-medium tracking-tight">
                Simple steps to reliable power
              </h2>
            </div>
            
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {process.map((item) => (
                <div key={item.step} className="text-center lg:text-left">
                  <span className="text-4xl font-serif font-medium text-accent">{item.step}</span>
                  <h3 className="mt-2 font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-primary-foreground/70">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-serif font-medium">Not sure which service you need?</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Book a free consultation and our experts will assess your property and recommend the best solution.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild>
                <Link href="/contact">Book Free Consultation</Link>
              </Button>
              <Button variant="outline" asChild>
                <a href="https://wa.me/2348064263647" target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
