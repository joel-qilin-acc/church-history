"use client"

import * as React from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Card, CardContent } from "@/components/ui/card"
import GradientText from "@/components/ui/gradient-text"

gsap.registerPlugin(ScrollTrigger)

export function About() {
    const sectionRef = React.useRef<HTMLElement>(null)
    const contentRef = React.useRef<HTMLDivElement>(null)
    const cardRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        const ctx = gsap.context(() => {
            // Reveal Heading & Text
            gsap.from(contentRef.current, {
                scrollTrigger: {
                    trigger: contentRef.current,
                    start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out",
            })

            // Reveal Card with a slight scale/tilt
            gsap.from(cardRef.current, {
                scrollTrigger: {
                    trigger: cardRef.current,
                    start: "top 75%",
                },
                x: 50,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out",
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            id="about"
            ref={sectionRef}
            className="py-24 bg-background relative overflow-hidden"
        >
            {/* Decorative Ornaments */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -ml-32 -mb-32" />

            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Content */}
                    <div ref={contentRef} className="space-y-8">
                        <div className="space-y-4">
                            <h2 className="text-sm uppercase tracking-[0.3em] text-primary font-bold">
                                Discovery Our Journey
                            </h2>
                            <GradientText
                                element="H2"
                                className="text-4xl md:text-5xl font-serif font-bold tracking-tight"
                            >
                                Faith, History & <br />
                                <span className="italic">Sacred Tradition</span>
                            </GradientText>
                        </div>

                        <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                            <p>
                                St Thomas Church, Pottamelkadavu, stands as a beacon of light and faith in the heart of our community.
                                Rooted in centuries of tradition, we are dedicated to preserving the spiritual heritage of our ancestors
                                while embracing the modern world with open hearts and minds.
                            </p>
                            <p>
                                Our parish is more than just a building; it is a vibrant family where every soul is welcomed,
                                nurtured, and empowered to grow in God&apos;s love. Through prayer, service, and fellowship,
                                we strive to manifest the gospel values in everything we do.
                            </p>
                        </div>

                        <div className="pt-4">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-400/10 text-amber-400 rounded-lg text-sm font-medium">
                                <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
                                Founded in 19XX
                            </div>
                        </div>
                    </div>

                    {/* Right: Decorative Card */}
                    <div ref={cardRef} className="relative group">
                        {/* Soft Glow Accent behind card */}
                        <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-2xl group-hover:bg-primary/20 transition-colors duration-500" />

                        <Card className="relative bg-card/40 backdrop-blur-xl border-border shadow-2xl overflow-hidden rounded-3xl group-hover:border-primary/20 transition-all duration-300">
                            <CardContent className="p-0">
                                <div className="aspect-[4/5] relative">
                                    {/* Image Placeholder with Gradient Overlay */}
                                    <div
                                        className="absolute inset-0 bg-cover bg-center"
                                        style={{ backgroundImage: `url('st thomas church.jpg')` }}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
                                    <div className="absolute inset-0 bg-black/40 hover:bg-black/20 transition-colors duration-500 z-10" />

                                    {/* Inner Content on Card */}
                                    <div className="absolute bottom-10 left-10 right-10 z-20 space-y-2">
                                        <p className="text-primary font-bold uppercase tracking-widest text-xs">Our Mission</p>
                                        <p className="text-2xl font-serif font-bold text-white">
                                            Building a legacy of faith for future generations.
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Decorative Floating Element */}
                        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary/20 backdrop-blur-3xl border border-white/10 rounded-2xl flex items-center justify-center shadow-xl rotate-12 group-hover:rotate-0 transition-transform duration-500">
                            <span className="text-primary text-3xl font-serif">†</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
