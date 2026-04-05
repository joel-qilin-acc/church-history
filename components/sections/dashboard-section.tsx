"use client"

import React from "react"
import Image from "next/image"

export function DashboardSection() {
    return (
        <section className="py-24 bg-background overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="relative py-20">
                    <div className="w-full h-3/6 absolute rounded-[70%] radial--blur opacity-40 mx-10 left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <div className="w-full aspect-video relative z-10">
                        <Image
                            priority
                            src="https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=1200&auto=format&fit=crop"
                            className="opacity-[0.9] rounded-2xl shadow-2xl border border-primary/10"
                            alt="Sacred Dashboard Overview"
                            sizes="100vw"
                            fill
                            style={{ objectFit: 'cover' }}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
