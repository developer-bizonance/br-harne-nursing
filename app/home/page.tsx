"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const images = [
    "/hero1.jpg",
    "/hero2.jpg",
    "/Lamp Lighting Ceremony2.jpg",
];

export default function Hero() {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % images.length);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    return (
        
            <section className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden">

                {images.map((image, index) => (
                    <div
                        key={image}
                        className={`absolute inset-0 transition-opacity duration-1000 ${current === index ? "opacity-100" : "opacity-0"
                            }`}
                    >
                        <Image
                            src={image}
                            alt={`B.R. Harne School of Nursing ${index + 1}`}
                            fill
                            priority={index === 0}
                            className="object-cover"
                        />
                    </div>
                ))}

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/20" />





                {/* Slider Dots */}
                <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrent(index)}
                            aria-label={`Go to slide ${index + 1}`}
                            className={`h-2.5 rounded-full transition-all ${current === index
                                    ? "w-7 bg-white"
                                    : "w-2.5 bg-white/60"
                                }`}
                        />
                    ))}
                </div>

            </section>
    
    );
}