"use client"

import * as React from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import GradientText from "@/components/ui/gradient-text"

gsap.registerPlugin(ScrollTrigger)

const historyEvents = [
    { year: "1910", title: "The Humble Beginning", description: "Our church was founded as a small chapel by a group of dedicated families in Pottamelkadavu.", image: "https://images.unsplash.com/photo-1510002165504-0985559f0fce?q=80&w=800" },
    { year: "1945", title: "Building the Sanctuary", description: "After years of growth, the foundation for the current stone sanctuary was laid, involving the entire community.", image: "https://images.unsplash.com/photo-1548625361-394073347f87?q=80&w=800" },
    { year: "1972", title: "Canonical Status", description: "Our parish was officially recognized as a separate entity, marked by a grand celebration.", image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=800" },
    { year: "1998", title: "The Great Renovation", description: "Extensive restoration work was completed to preserve the architectural heritage while adding modern amenities.", image: "https://images.unsplash.com/photo-1519449556851-5720b33ec2ec?q=80&w=800" },
    { year: "2024", title: "Continuing the Legacy", description: "Today, we stand as a lighthouse of spiritual growth and community service for thousands of faithful.", image: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=800" },
]

export default function HistoryPage() {
    const containerRef = React.useRef<HTMLDivElement>(null)
    const itemsRef = React.useRef<(HTMLDivElement | null)[]>([])

    React.useEffect(() => {
        const ctx = gsap.context(() => {
            itemsRef.current.forEach((item, index) => {
                if (!item) return
                gsap.from(item, {
                    scrollTrigger: {
                        trigger: item,
                        start: "top 85%",
                    },
                    x: index % 2 === 0 ? -50 : 50,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out",
                })
            })
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <main className="min-h-screen bg-background pt-32">
            <Navbar />

            <section className="py-16 container mx-auto px-4 md:px-6">
                <div className="max-w-4xl mx-auto text-center space-y-6 mb-24">
                    <GradientText
                        element="H1"
                        className="text-5xl md:text-7xl font-serif font-bold tracking-tight"
                    >
                        Our <span className="italic">History</span>
                    </GradientText>
                    <p className="text-xl text-muted-foreground leading-relaxed">
                        A chronicle of faith, resilience, and community that has shaped <br className="hidden md:block" />
                        St Thomas Church through the generations.
                    </p>
                    <div className="w-24 h-1 bg-primary/20 mx-auto rounded-full mt-8" />
                </div>

                <div ref={containerRef} className="relative max-w-5xl mx-auto py-12">
                    {/* Vertical Timeline Line */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent hidden md:block" />

                    <div className="space-y-24">
                        {historyEvents.map((event, index) => (
                            <div
                                key={event.year}
                                ref={(el) => { itemsRef.current[index] = el }}
                                className={`relative flex flex-col md:flex-row items-center gap-12 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                {/* Year Marker */}
                                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-0 w-12 h-12 bg-background rounded-full items-center justify-center z-10 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                                    <span className="text-primary font-bold text-xs">{event.year}</span>
                                </div>

                                <div className="w-full md:w-1/2 text-center md:text-left">
                                    <div className={`space-y-3 ${index % 2 !== 0 ? 'md:text-right' : ''}`}>
                                        <span className="md:hidden text-primary font-bold text-2xl tracking-widest block mb-2">{event.year}</span>
                                        <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground">{event.title}</h3>
                                        <p className="text-muted-foreground leading-relaxed">{event.description}</p>
                                    </div>
                                </div>

                                <div className="w-full md:w-1/2">
                                    <div className="aspect-video bg-accent/30 rounded-3xl overflow-hidden relative group">
                                        <img
                                            src={event.image}
                                            alt={event.title}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    )
}
