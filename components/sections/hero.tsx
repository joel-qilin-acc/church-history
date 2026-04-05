"use client"

import * as React from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Button } from "@/components/ui/button"
import { ThreeScene } from "@/components/three/three-scene"
import { cn } from "@/lib/utils"

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger)
}

export function Hero() {
    const containerRef = React.useRef<HTMLDivElement>(null)
    const titleRef = React.useRef<HTMLHeadingElement>(null)
    const subtitleRef = React.useRef<HTMLParagraphElement>(null)
    const btnGroupRef = React.useRef<HTMLDivElement>(null)
    const bgRef = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: "power4.out" } })

            tl.from(bgRef.current, {
                scale: 1.1,
                opacity: 0,
                duration: 2,
            })
                .from(titleRef.current, {
                    y: 60,
                    opacity: 0,
                    duration: 1.5,
                }, "-=1.5")
                .from(subtitleRef.current, {
                    y: 30,
                    opacity: 0,
                    duration: 1.2,
                }, "-=1.2")
                .from(btnGroupRef.current, {
                    y: 20,
                    opacity: 0,
                    duration: 1,
                }, "-=1")

            // Parallax effect
            gsap.to(bgRef.current, {
                yPercent: 15,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: true
                }
            })
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505]"
        >
            {/* Sacred Altar Background Image */}
            <div ref={bgRef} className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 bg-[url('/altar.jpg')] bg-cover bg-[center_68%] brightness-[0.5] saturate-[0.85]"
                    aria-hidden="true"
                />

                {/* Dark Overlay for contrast */}
                <div className="absolute inset-0 bg-black/60" />

                {/* Divine Focal Glow at the Altar base */}
                <div className="absolute top-[70%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[140px] opacity-40" />

                {/* Vignette to focus on the center */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_70%,_transparent_20%,_rgba(0,0,0,0.7)_100%)]" />
            </div>

            {/* Content Layer */}
            <div className="container mx-auto px-4 md:px-6 relative z-40 text-center flex items-center justify-center min-h-screen pt-24 pb-10">
                <div className="flex flex-col items-center space-y-0 w-full max-w-5xl">
                    {/* Native 3D Crucifix Model - Positioned to sit on the altar */}
                    <div className="relative w-[600px] h-[320px]">
                        <div className="absolute inset-x-0 bottom-4 h-8 bg-primary/20 blur-[50px] rounded-full -z-10 opacity-40" />
                        <React.Suspense fallback={<div className="w-full h-full flex items-center justify-center text-white/50 italic animate-pulse text-[10px] tracking-widest">Establishing Devotional Connection...</div>}>
                            <ThreeScene />
                        </React.Suspense>
                    </div>

                    <div className="space-y-2 max-w-4xl -mt-20">
                        <div className="inline-block">
                            <span className="text-[8px] md:text-[9px] uppercase tracking-[0.8em] text-primary/80 font-semibold block">
                                Sacred • Divine • Eternal
                            </span>
                        </div>
                        <h1
                            ref={titleRef}
                            className="text-[28px] md:text-[45px] lg:text-[64px] font-serif leading-[1.1] tracking-tight text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.8)]"
                        >
                            <span className="opacity-70 font-light block mb-1 text-[11px] md:text-[13px] tracking-[0.6em] uppercase">POTTAMELKADAVU</span>
                            
                            St Thomas Church
                        </h1>
                        <p
                            ref={subtitleRef}
                            className="text-sm md:text-base text-gray-300 font-light max-w-2xl mx-auto leading-relaxed italic"
                        >
                            "I am the way, the truth, and the life."
                            <br />
                            <span className="not-italic text-gray-500 text-[9px] tracking-[0.3em] uppercase mt-2 block font-medium">A Haven of Faith, Hope & Community</span>
                        </p>
                    </div>

                    <div
                        ref={btnGroupRef}
                        className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6"
                    >
                        <Button
                            size="lg"
                            className="px-10 py-6 text-xs font-serif bg-primary text-primary-foreground hover:bg-primary/90 border-none rounded-full transition-all duration-300 tracking-[0.2em] shadow-[0_0_30px_rgba(212,175,55,0.25)] hover:shadow-[0_0_50px_rgba(212,175,55,0.35)] hover:scale-105"
                        >
                            DISCOVER OUR STORY
                        </Button>
                        <Button
                            variant="ghost"
                            size="lg"
                            className="px-10 py-6 text-xs font-serif text-white hover:bg-white hover:text-black border border-white/30 rounded-full tracking-[0.2em] backdrop-blur-md transition-all duration-300 hover:scale-105"
                        >
                            JOIN THE COMMUNION
                        </Button>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white/15">
                <span className="text-[9px] uppercase tracking-[0.4em]">Explore Below</span>
                <div className="w-px h-10 bg-linear-to-b from-white/30 via-white/5 to-transparent" />
            </div>
        </section>
    )
}
