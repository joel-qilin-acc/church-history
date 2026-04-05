"use client"

import * as React from "react"
import { gsap } from "gsap"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, Facebook, Instagram } from "lucide-react"
import GradientText from "@/components/ui/gradient-text"

export default function ParishPriestPage() {
    const containerRef = React.useRef<HTMLDivElement>(null)
    const imageRef = React.useRef<HTMLDivElement>(null)
    const contentRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(imageRef.current, {
                x: -50,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out",
            })
            gsap.from(contentRef.current, {
                x: 50,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out",
                delay: 0.2,
            })
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <main className="min-h-screen bg-background pt-32">
            <Navbar />

            <section ref={containerRef} className="py-16 container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
                    {/* Priest Image Card */}
                    <div ref={imageRef} className="relative group">
                        <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl group-hover:bg-primary/20 transition-colors duration-500" />
                        <Card className="relative bg-card/40 backdrop-blur-xl border-none shadow-2xl overflow-hidden rounded-3xl">
                            <div className="aspect-[3/4] relative overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1544717297-fa25a809e573?q=80&w=800&auto=format&fit=crop"
                                    alt="Rev. Fr. Joseph Thomas"
                                    className="w-full h-full object-cover"
                                />
                                {/* Decorative Accent */}
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
                            </div>
                        </Card>
                    </div>

                    {/* Biography & Message */}
                    <div ref={contentRef} className="space-y-8">
                        <div className="space-y-4">
                            <h1 className="text-sm uppercase tracking-[0.3em] text-primary font-bold">
                                Spiritual Leader
                            </h1>
                            <GradientText
                                element="H2"
                                className="text-4xl md:text-5xl font-serif font-bold tracking-tight"
                            >
                                Rev. Fr. Joseph Thomas
                            </GradientText>
                            <div className="w-16 h-1 bg-primary/30 rounded-full" />
                        </div>

                        <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                            <p className="font-serif italic text-foreground text-xl">
                                &quot;My mission is to lead this parish as a family of faith, serving one another with humility and reflecting the love of Christ in our daily lives.&quot;
                            </p>
                            <p>
                                Fr. Joseph Thomas has been serving as the Parish Priest of St Thomas Church since 20XX.
                                With a deep focus on community building and youth empowerment, he has initiated several
                                social and spiritual programs that have revitalized our parish life.
                            </p>
                            <p>
                                Prior to joining us, he served in various capacities across the diocese,
                                bringing a wealth of experience in pastoral care and theological education.
                                His doors are always open for those seeking spiritual guidance or a friendly word.
                            </p>
                        </div>

                        {/* Contact & Socials */}
                        <div className="pt-6 space-y-4">
                            <h4 className="text-sm font-bold uppercase tracking-widest text-foreground">Get in touch</h4>
                            <div className="flex flex-wrap gap-4">
                                <div className="flex items-center gap-2 px-4 py-2 bg-accent/50 rounded-full text-sm">
                                    <Mail className="h-4 w-4 text-primary" />
                                    <span>priest@stthomaschurch.com</span>
                                </div>
                                <div className="flex items-center gap-2 px-4 py-2 bg-accent/50 rounded-full text-sm">
                                    <Phone className="h-4 w-4 text-primary" />
                                    <span>+91 000 000 0000</span>
                                </div>
                            </div>
                            <div className="flex gap-4 pt-2">
                                <a href="#" className="p-2 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors">
                                    <Facebook className="h-5 w-5 text-primary" />
                                </a>
                                <a href="#" className="p-2 bg-primary/10 rounded-full hover:bg-primary/20 transition-colors">
                                    <Instagram className="h-5 w-5 text-primary" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    )
}
