import { CheckCircle, Award, Users, Globe } from "lucide-react"
import Image from "next/image"

export default function About() {
  const highlights = [
    {
      icon: Award,
      title: "Industry Expertise",
      description: "Over 20 years of experience in insurance brokerage and risk management.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Dedicated professionals committed to finding the best solutions for you.",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Access to international insurance markets and providers.",
    },
    {
      icon: CheckCircle,
      title: "Trusted Partner",
      description: "FCA regulated and BIBA member, ensuring compliance and quality.",
    },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">About FirstClock Insurance</h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl leading-relaxed">
            We are a leading independent insurance broker dedicated to providing expert guidance and comprehensive
            coverage solutions.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-foreground/70 mb-4 leading-relaxed">
                FirstClock Insurance Brokers was founded with a simple mission: to provide businesses and individuals
                with expert insurance advice and comprehensive coverage solutions.
              </p>
              <p className="text-lg text-foreground/70 mb-4 leading-relaxed">
                Over the years, we have built a reputation for excellence, integrity, and customer-focused service. Our
                team of experienced brokers works tirelessly to understand your unique needs and find the best insurance
                solutions available.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Today, we are proud to serve hundreds of clients across the UK, from small businesses to large
                corporations, and from individuals to high-net-worth families.
              </p>
            </div>
            <div className="order-1 md:order-2 relative rounded-lg overflow-hidden h-80 md:h-96 shadow-lg">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/krakenimages-Y5bvRlcCx8k-unsplash-98QnwHs49q419qZAFf0UjkjjBk0yqj.jpg"
                alt="FirstClock Insurance team collaboration"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              We are committed to delivering exceptional service and value to every client.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {highlights.map((item, index) => {
              const Icon = item.icon
              return (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Icon className="text-accent" size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-foreground/70 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Credentials</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="bg-card border border-border rounded-lg p-8 text-center hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-accent mb-2">FCA Regulated</h3>
              <p className="text-foreground/70 leading-relaxed">
                We are fully regulated by the Financial Conduct Authority, ensuring compliance with all industry
                standards.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-8 text-center hover:shadow-lg transition-shadow">
              <h3 className="text-2xl font-bold text-accent mb-2">BIBA Member</h3>
              <p className="text-foreground/70 leading-relaxed">
                We are proud members of the British Insurance Brokers' Association, committed to professional
                excellence.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
