"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle, Building2, Truck, Users } from "lucide-react"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const heroRef = useRef(null)
  const contentRef = useRef(null)
  const featureBoxesRef = useRef(null)
  const whyChooseRef = useRef(null)
  const ctaRef = useRef(null)
  const statsRef = useRef(null)
  const testimonialsRef = useRef(null)
  const whatWeOfferRef = useRef(null)
  const servicesRef = useRef(null)
  const finalCtaRef = useRef(null)

  const whyChooseUs = [{ label: "Tailored Solutions" }, { label: "Highly Qualified" }, { label: "No Call Centres" }]

  const stats = [
    { number: "20+", label: "Years Experience" },
    { number: "500+", label: "Clients Served" },
    { number: "100%", label: "Client Satisfaction" },
  ]

  const testimonials = [
    {
      quote: "FirstClock Insurance provided exceptional service and found us the best coverage at competitive rates.",
      author: "John Smith",
      company: "Smith & Co Ltd",
    },
    {
      quote:
        "Their team is knowledgeable, responsive, and truly cares about finding the right solutions for our business.",
      author: "Sarah Johnson",
      company: "Johnson Fleet Services",
    },
    {
      quote: "Outstanding support and personalized attention. They understand our business needs perfectly.",
      author: "Michael Brown",
      company: "Brown Private Clients",
    },
  ]

  const services = [
    {
      icon: Building2,
      title: "Commercial",
      description:
        "Our commercial team provide insurance advice to commercial and industrial businesses of all sizes. We can source a wide range of covers to suit the specific requirements.",
    },
    {
      icon: Truck,
      title: "Fleet",
      description:
        "Our fleet team provides advice for your business fleet. We can source a whole range of covers including HCV fleets, LGV fleets, mixed fleets and specialist fleets.",
    },
    {
      icon: Users,
      title: "Private Clients",
      description:
        "Our private client team provides advice and insurance for anything that is not covered by a standard domestic and personal insurance. From classic cars to family trusts.",
    },
  ]

  useEffect(() => {
    // Hero section fade-in
    gsap.from(heroRef.current, {
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
    })

    // Content section slide-up and fade-in
    gsap.from(contentRef.current, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      delay: 0.2,
      ease: "power2.out",
    })

    // Feature boxes stagger animation
    const featureBoxes = featureBoxesRef.current?.querySelectorAll("div > div:first-child > div")
    if (featureBoxes) {
      gsap.from(featureBoxes, {
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.15,
        delay: 0.4,
        ease: "power2.out",
      })
    }

    // Why Choose Us items animation
    const whyItems = whyChooseRef.current?.querySelectorAll("div > div")
    if (whyItems) {
      gsap.from(whyItems, {
        opacity: 0,
        x: -20,
        duration: 0.6,
        stagger: 0.1,
        delay: 0.6,
        ease: "power2.out",
      })
    }

    // CTA button animation
    gsap.from(ctaRef.current, {
      opacity: 0,
      scale: 0.9,
      duration: 0.6,
      delay: 0.8,
      ease: "back.out",
    })

    // Stats section animation
    const statItems = statsRef.current?.querySelectorAll("div > div")
    if (statItems) {
      gsap.from(statItems, {
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      })
    }

    // Testimonials animation
    const testimonialCards = testimonialsRef.current?.querySelectorAll("div > div > div")
    if (testimonialCards) {
      gsap.from(testimonialCards, {
        scrollTrigger: {
          trigger: testimonialsRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
      })
    }

    // What We Offer section - scroll triggered
    gsap.from(whatWeOfferRef.current?.querySelector("h2"), {
      scrollTrigger: {
        trigger: whatWeOfferRef.current,
        start: "top 80%",
      },
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power2.out",
    })

    gsap.from(whatWeOfferRef.current?.querySelector("div > div:last-child"), {
      scrollTrigger: {
        trigger: whatWeOfferRef.current,
        start: "top 80%",
      },
      opacity: 0,
      x: 40,
      duration: 0.8,
      delay: 0.2,
      ease: "power2.out",
    })

    // Services cards stagger animation
    const serviceCards = servicesRef.current?.querySelectorAll("div > div > div")
    if (serviceCards) {
      gsap.from(serviceCards, {
        scrollTrigger: {
          trigger: servicesRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
      })
    }

    // Final CTA section animation
    gsap.from(finalCtaRef.current?.querySelector("h2"), {
      scrollTrigger: {
        trigger: finalCtaRef.current,
        start: "top 80%",
      },
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power2.out",
    })

    gsap.from(finalCtaRef.current?.querySelector("a"), {
      scrollTrigger: {
        trigger: finalCtaRef.current,
        start: "top 80%",
      },
      opacity: 0,
      scale: 0.9,
      duration: 0.6,
      delay: 0.3,
      ease: "back.out",
    })
  }, [])

  return (
    <main>
      <section
        ref={heroRef}
        className="relative h-96 md:h-[500px] lg:h-[600px] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=1200')",
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </section>

      <section ref={contentRef} className="bg-primary text-primary-foreground py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col">
            {/* Tagline and Heading */}
            <p className="text-accent font-semibold text-sm md:text-base mb-4">
              Empowering Clients, Protecting Futures.
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold mb-6 text-balance leading-tight">
              Products That Meet Your Insurance Needs
            </h1>
            <p className="text-lg text-primary-foreground/90 mb-8 text-balance leading-relaxed max-w-3xl">
              Our aim is to learn as much as possible about our clients' businesses and operations, so we can implement
              strategies to improve their business and the level of service we provide to insurance.
            </p>

            {/* Feature Boxes */}
            <div ref={featureBoxesRef} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-lg p-4">
                <h3 className="font-semibold text-base mb-2">No Call Centres</h3>
                <p className="text-sm text-primary-foreground/80">
                  Our staff are highly qualified brokers with years of insurance experience. You will be dealing with
                  the same person each time you contact us.
                </p>
              </div>
              <div className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-lg p-4">
                <h3 className="font-semibold text-base mb-2">Highly Qualified</h3>
                <p className="text-sm text-primary-foreground/80">
                  Our staff are highly qualified brokers with years of insurance experience. You will be dealing with
                  the same person each time you contact us.
                </p>
              </div>
            </div>

            {/* Why Choose Us */}
            <div ref={whyChooseRef} className="mb-8">
              <h3 className="font-semibold text-base mb-4">Why Choose Us</h3>
              <div className="space-y-3">
                {whyChooseUs.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-accent flex-shrink-0" />
                    <span className="text-primary-foreground/90">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div ref={ctaRef}>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity w-fit"
              >
                Insurance Services
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Added trust and credibility metrics */}
      <section ref={statsRef} className="py-16 md:py-24 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">{stat.number}</div>
                <p className="text-foreground/70 text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section - Added social proof with client testimonials */}
      <section ref={testimonialsRef} className="py-16 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-foreground/70 text-lg">Trusted by businesses across the UK</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-background border border-border rounded-lg p-8 hover:shadow-lg transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-accent text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-foreground/80 mb-6 italic leading-relaxed">"{testimonial.quote}"</p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-foreground/60">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section ref={whatWeOfferRef} className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">What We Offer</h2>
              <p className="text-lg text-foreground/70 mb-4 leading-relaxed">
                Overall, our clients benefit from our wealth of knowledge in arranging their insurance and providing
                them with only the highest levels of personal service and tailored advice.
              </p>
              <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
                This is guaranteed by our senior team who provide an alternative perspective service, taking time to
                understand and help your business plan and factor in the key risks to your risk assessment cost
                effectively.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Achieving consistent improvement in the financial and insurance arrangements is the foundation of our
                service to all clients.
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.1.0&auto=format&fit=crop&q=60&w=600"
                alt="Professional team meeting"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services To Suit Your Needs */}
      <section ref={servicesRef} className="py-16 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Services To Suit Your Needs</h2>
              <p className="text-foreground/70">Empowering your insurance</p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity w-fit"
            >
              Find Out More
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={index}
                  className="bg-background border border-border rounded-lg p-8 hover:shadow-lg transition-shadow"
                >
                  <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                    <Icon className="text-accent" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-accent">{service.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">{service.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={finalCtaRef} className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Ready to Protect Your Future?</h2>
          <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed">
            Contact our team today for a personalized insurance consultation.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Contact Us Today
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  )
}
