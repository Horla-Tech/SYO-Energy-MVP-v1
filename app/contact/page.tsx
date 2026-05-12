"use client"

import { PageHeader } from "@/components/page-header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, MessageCircle, Video, Clock, Calendar } from "lucide-react"

const contactMethods = [
  {
    icon: Phone,
    title: "Call Us",
    description: "Speak directly with our team",
    value: "080 6426 3647",
    href: "tel:+2348064263647",
    action: "Call Now",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Quick responses guaranteed",
    value: "Send a message",
    href: "https://wa.me/2348064263647?text=Hello%2C%20I%27m%20interested%20in%20your%20energy%20solutions",
    action: "Start Chat",
    highlight: true,
  },
  {
    icon: Mail,
    title: "Email",
    description: "For detailed inquiries",
    value: "yussufsanni19@gmail.com",
    href: "mailto:yussufsanni19@gmail.com",
    action: "Send Email",
  },
]

export default function ContactPage() {
  const openCallPopup = () => {
    window.open(
      "https://calendly.com/yussufsanni19/on-call-consultation",
      "calendly-popup",
      "width=600,height=700,scrollbars=yes"
    )
  }

  return (
    <>
      <PageHeader />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-accent uppercase tracking-wider">Contact Us</p>
              <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight text-balance">
                Ready to fix your power problems?
              </h1>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                Get in touch for a free consultation. No obligation, no pressure. Just honest advice 
                about the best energy solution for your needs.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-8">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid sm:grid-cols-3 gap-4">
              {contactMethods.map((method) => (
                <a
                  key={method.title}
                  href={method.href}
                  target={method.href.startsWith("http") ? "_blank" : undefined}
                  rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={`p-5 rounded-xl border transition-colors ${
                    method.highlight 
                      ? "bg-[#25D366] text-white border-[#25D366] hover:bg-[#22c55e]" 
                      : "bg-card border-border hover:border-accent/50"
                  }`}
                >
                  <method.icon className={`w-5 h-5 ${method.highlight ? "text-white" : "text-accent"}`} />
                  <h3 className="mt-3 font-semibold">{method.title}</h3>
                  <p className={`text-sm ${method.highlight ? "text-white/80" : "text-muted-foreground"}`}>
                    {method.description}
                  </p>
                  <p className={`mt-2 text-sm font-medium ${method.highlight ? "text-white" : ""}`}>
                    {method.value}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Booking Options */}
        <section className="py-10 bg-secondary/50">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Virtual Consultation */}
              <div className="bg-card rounded-xl border border-border p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <Video className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Book a Call</h3>
                    <p className="text-sm text-muted-foreground">Free virtual consultation</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  Discuss your energy needs with our experts from the comfort of your home. 
                  Get personalized recommendations and pricing estimates.
                </p>
                <Button onClick={openCallPopup} className="w-full">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule a Call
                </Button>
              </div>

              {/* Info Card */}
              <div className="bg-card rounded-xl border border-border p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Business Hours</h3>
                    <p className="text-sm text-muted-foreground">When we are available</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span className="font-medium">8:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span className="font-medium">9:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span className="font-medium">Closed</span>
                  </div>
                </div>
                <p className="mt-4 text-xs text-muted-foreground">
                  Emergency support available 24/7 for existing customers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Embedded Calendly for Site Inspection */}
        <section className="py-10">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 text-accent mb-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm font-medium uppercase tracking-wider">Site Inspection</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-medium">Book a Free Site Inspection</h2>
              <p className="mt-2 text-muted-foreground">
                Our team will visit your property, assess your needs, and provide a detailed proposal.
              </p>
            </div>
            
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <iframe
                src="https://calendly.com/yussufsanni19/30min?hide_gdpr_banner=1&background_color=faf9f6&text_color=1a1a1a&primary_color=d97706"
                width="100%"
                height="580"
                frameBorder="0"
                title="Schedule a site inspection"
                className="min-h-[580px]"
              />
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="py-10 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
              <div>
                <h2 className="text-xl sm:text-2xl font-serif font-medium">Based in Lagos, Nigeria</h2>
                <p className="mt-1 text-primary-foreground/70">Serving clients across the nation</p>
              </div>
              <Button variant="secondary" asChild>
                <a href="https://wa.me/2348064263647" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Message Us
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
