"use client"

import * as React from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import GradientText from "@/components/ui/gradient-text"

gsap.registerPlugin(ScrollTrigger)

const galleryItems = [
    { id: 1, title: "Altar Splendor", category: "Interior", size: "col-span-1", image: "https://images.unsplash.com/photo-1548625361-394073347f87?q=80&w=800&auto=format&fit=crop" },
    { id: 2, title: "Sacred Bells", category: "Architecture", size: "col-span-1", image: "https://images.unsplash.com/photo-1590076212dee-728637731778?q=80&w=800&auto=format&fit=crop" },
    { id: 3, title: "Parish Gathering", category: "Community", size: "col-span-1 lg:col-span-2", image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=1200&auto=format&fit=crop" },
    { id: 4, title: "Evening Prayer", category: "Service", size: "col-span-1", image: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=800&auto=format&fit=crop" },
    { id: 5, title: "Stained Glass", category: "Art", size: "col-span-1", image: "https://images.unsplash.com/photo-1515324423000-0583f7ca2de8?q=80&w=800&auto=format&fit=crop" },
    { id: 6, title: "Grand Entrance", category: "Exterior", size: "col-span-1", image: "https://images.unsplash.com/photo-1519449556851-5720b33ec2ec?q=80&w=800&auto=format&fit=crop" },
]

export function Gallery() {
    const containerRef = React.useRef<HTMLElement>(null)
    const itemsRef = React.useRef<(HTMLDivElement | null)[]>([])

    React.useEffect(() => {
        const ctx = gsap.context(() => {
            // Staggered Fade-in Animation
            gsap.from(itemsRef.current, {
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 70%",
                },
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out",
            })
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section id="gallery" ref={containerRef} className="py-24 bg-background/50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center space-y-4 mb-16">
                    <h2 className="text-sm uppercase tracking-[0.3em] text-primary font-bold">
                        Sacred Moments
                    </h2>
                    <GradientText
                        element="H2"
                        className="text-4xl md:text-5xl font-serif font-bold tracking-tight"
                    >
                        Our <span className="italic">Gallery</span>
                    </GradientText>
                    <div className="w-24 h-1 bg-primary/30 mx-auto rounded-full mt-4" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {galleryItems.map((item, index) => (
                        <div
                            key={item.id}
                            ref={(el) => { itemsRef.current[index] = el }}
                            className={item.size}
                        >
                            <Card className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-none bg-accent shadow-xl group cursor-pointer">
                                {/* Background Overlay */}
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500 z-10" />

                                {/* Image Placeholder Effect */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                />

                                {/* Content Overlay */}
                                <div className="absolute inset-0 p-8 flex flex-col justify-end z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="space-y-1">
                                        <p className="text-primary text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            {item.category}
                                        </p>
                                        <h4 className="text-xl font-serif font-bold text-white">
                                            {item.title}
                                        </h4>
                                    </div>

                                    {/* Subtle Glow on Hover (No Border) */}
                                    <div className="absolute inset-0 bg-primary/5 rounded-2xl transition-all duration-500 opacity-0 group-hover:opacity-100" />
                                </div>

                                {/* Lightbox / View Icon Placeholder */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 z-30 scale-50 group-hover:scale-100">
                                    <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                                        <span className="text-white text-xl">+</span>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <Button variant="ghost" className="text-white hover:bg-primary hover:text-primary-foreground border border-primary/20 rounded-full px-8 py-6 h-auto transition-all duration-300 hover:scale-105">
                        View All Memories
                    </Button>
                </div>
            </div>
        </section>
    )
}
