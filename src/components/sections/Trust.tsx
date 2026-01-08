"use client";

import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
    {
        value: 100,
        suffix: "%",
        label: "Indépendant",
        subtext: "Zéro conflit d'intérêt. Vos intérêts avant tout.",
    },
    {
        value: 24,
        suffix: "h",
        label: "Réactivité",
        subtext: "Délai de réponse maximum garanti à vos demandes.",
    },
    {
        value: 500,
        suffix: "+",
        label: "Clients Satisfaits",
        subtext: "Des particuliers et des entreprises accompagnés au quotidien.",
    },
];

const AnimatedCounter = ({ value, suffix }: { value: number; suffix: string }) => {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    // Use spring for smooth counting
    const springValue = useSpring(0, {
        damping: 30, // Higher damping = less overshoot, smoother stop
        stiffness: 100,
        duration: 2000, // Roughly 2 seconds
    });

    // Map spring value to rounded number
    const displayValue = useTransform(springValue, (current) => Math.round(current));

    useEffect(() => {
        if (inView) {
            springValue.set(value);
        }
    }, [inView, value, springValue]);

    // We need to render this value manually because useTransform returns a MotionValue
    // But we can just use a simple motion.span

    // Custom text rendering logic for proper SSR hydration safety:
    // We'll use a state to update text content or just use motion

    return (
        <span className="flex items-baseline">
            <motion.span ref={ref} className="tabular-nums">
                {displayValue}
            </motion.span>
            <span>{suffix}</span>
        </span>
    );
};

const Trust = () => {
    return (
        <section className="py-20 bg-primary text-primary-foreground">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-primary-foreground/20">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="px-4 py-8 md:py-0 space-y-2"
                        >
                            <div className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 flex justify-center">
                                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                            </div>
                            <h3 className="text-xl font-bold tracking-tight uppercase text-primary-foreground/90">{stat.label}</h3>
                            <p className="text-primary-foreground/70 leading-relaxed max-w-xs mx-auto">
                                {stat.subtext}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Trust;
