"use client"

import { Briefcase, TrendingUp, Users, AlertCircle, Lock, Shield, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Services() {
  const heroRef = useRef(null)
  const servicesGridRef = useRef(null)
  const ctaRef = useRef(null)

  const services = [
    {
      icon: Briefcase,
      title: "Commercial Insurance",
      description:
        "Our commercial team provide insurance advice to commercial and industrial businesses of all sizes. We can source a wide range of covers to suit the specific requirements.",
      features: [
        "Property Insurance",
        "Public Liability",
        "Employers Liability",
        "Professional Indemnity",
        "Directors & Officers Liability",
      ],
    },
    {
      icon: TrendingUp,
      title: "Fleet Insurance",
      description:
        "Our fleet team provides advice for your business fleet. We can source a whole range of covers including HCV fleets, LGV fleets, mixed fleets and specialist fleets.",
      features: [
        "Multi-Vehicle Coverage",
        "Telematics Integration",
        "Driver Training Programs",
        "Claims Management",
        "Fuel Card Integration",
      ],
    },
    {
      icon: Users,
      title: "Private Clients",
      description:
        "Our private client team provides advice and insurance for anything that is not covered by a standard domestic and personal insurance. From classic cars to family trusts.",
      features: [
        "Bespoke Coverage",
        "Wealth Protection",
        "Art & Collectibles",
        "Personal Liability",
        "International Coverage",
      ],
    },
    {
      icon: AlertCircle,
      title: "Crime Insurance",
      description:
        "Protection against theft, fraud, embezzlement, and other criminal activities affecting your business.",
      features: ["Employee Dishonesty", "Theft Coverage", "Fraud Protection", "Money & Securities", "Cyber Crime"],
    },
    {
      icon: Lock,
      title: "Cyber Insurance",
      description: "Defense against data breaches, ransomware, and other cyber threats to your business.",
      features: [
        "Data Breach Coverage",
        "Ransomware Protection",
        "Business Interruption",
        "Cyber Extortion",
        "Incident Response",
      ],
    },
    {
      icon: Shield,
      title: "Claims Management",
      description: "Expert support and guidance throughout the entire claims process, ensuring fair settlements.",
      features: [
        "Claims Advocacy",
        "Expert Assessment",
        "Negotiation Support",
        "24/7 Claims Hotline",
        "Settlement Assistance",
      ],
    },
  ]

  useEffect(() => {
    // Hero section animation
    gsap.from(heroRef.current?.querySelector("h1"), {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power2.out",
    })

    gsap.from(heroRef.current?.querySelector("p"), {
      opacity: 0,
      y: 30,
      duration: 0.8,
      delay: 0.2,
      ease: "power2.out",
    })

    // Services cards stagger animation
    const serviceCards = servicesGridRef.current?.querySelectorAll("div > div")
    if (serviceCards) {
      gsap.from(serviceCards, {
        scrollTrigger: {
          trigger: servicesGridRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.12,
        ease: "power2.out",
      })
    }

    // CTA section animation
    gsap.from(ctaRef.current?.querySelector("h2"), {
      scrollTrigger: {
        trigger: ctaRef.current,
        start: "top 80%",
      },
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power2.out",
    })

    gsap.from(ctaRef.current?.querySelector("a"), {
      scrollTrigger: {
        trigger: ctaRef.current,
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
      {/* Hero Section */}
      <section ref={heroRef} className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Our Insurance Services</h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl leading-relaxed">
            We offer a comprehensive range of insurance solutions tailored to your specific needs and business
            requirements.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={servicesGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={index}
                  className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-shadow flex flex-col h-full"
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-accent" size={24} />
                  </div>
                  <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-foreground/70 mb-6 flex-grow leading-relaxed">{service.description}</p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-sm text-foreground/80 mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-foreground/70">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all"
                  >
                    Learn More
                    <ArrowRight size={18} />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Need a Custom Solution?</h2>
          <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed">
            Our expert team can create a tailored insurance package that meets your unique requirements.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Get in Touch
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  )
}
