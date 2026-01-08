"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, TrendingUp, Users, Phone, MessageCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const FloatingBadge = ({ icon: Icon, label, className, delay }: { icon: any, label: string, className?: string, delay: number }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay, duration: 0.8, ease: "backOut" }}
        className={`absolute hidden md:flex items-center gap-3 p-3 pr-5 bg-white/80 backdrop-blur-md border border-white/50 shadow-xl rounded-full ${className}`}
    >
        <div className="p-2 bg-primary/10 rounded-full text-primary">
            <Icon size={20} />
        </div>
        <span className="text-sm font-medium text-foreground">{label}</span>
    </motion.div>
);

const PhoneMenu = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.9 }}
                        className="flex flex-col gap-3"
                    >
                        <a
                            href="https://wa.me/41796392020"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 px-5 py-3 bg-[#25D366] text-white rounded-full shadow-lg hover:brightness-110 transition-all"
                        >
                            <MessageCircle size={20} />
                            <span className="font-medium">WhatsApp</span>
                        </a>
                        <a
                            href="tel:+41796392020"
                            className="flex items-center gap-3 px-5 py-3 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 transition-all"
                        >
                            <Phone size={20} />
                            <span className="font-medium">Appeler</span>
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="relative group flex items-center justify-center w-16 h-16 bg-primary text-primary-foreground rounded-full shadow-2xl overflow-hidden"
            >
                {/* Pulse Effect */}
                <span className="absolute inset-0 rounded-full bg-primary opacity-20 group-hover:animate-ping duration-1000" />

                <motion.div
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                >
                    {isOpen ? <X size={28} /> : <Phone size={28} className="animate-pulse" />}
                </motion.div>
            </motion.button>
        </div>
    );
};

const Hero = () => {
    return (
        <section id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">

            {/* Dynamic Background Grid */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
                <div className="absolute top-0 left-0 right-0 h-[50vh] bg-gradient-to-b from-secondary/30 to-transparent pointer-events-none" />
            </div>

            {/* Ambient Glows */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-[-10%] left-[10%] w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[100px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.3, 0.4, 0.3],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] bg-indigo-100/40 rounded-full blur-[100px]"
                />
            </div>

            <div className="container mx-auto px-6 relative z-10 w-full">
                {/* Phone FAB */}
                <PhoneMenu />

                <div className="max-w-5xl mx-auto text-center relative">

                    {/* Floating Elements (Decorative) */}
                    <FloatingBadge icon={ShieldCheck} label="Courtier Certifié FINMA" className="top-0 -left-12 -translate-y-full" delay={0.8} />
                    <FloatingBadge icon={TrendingUp} label="Optimisation Fiscale" className="top-1/4 -right-16" delay={1} />
                    <FloatingBadge icon={Users} label="Conseil Indépendant" className="top-1/2 -left-16" delay={1.2} />

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="space-y-8"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-secondary text-sm font-medium text-muted-foreground mb-4">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            Disponible pour nouveaux mandats
                        </div>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-foreground leading-[1.05]">
                            L'Excellence <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-slate-500">
                                Assurantielle Suisse.
                            </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
                            Une gestion de patrimoine et d'assurances sans compromis.
                            <span className="hidden md:inline"> Expertise, indépendance et proximité pour sécuriser votre avenir.</span>
                        </p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
                        >
                            <Button size="lg" className="h-14 px-8 text-lg rounded-full w-full sm:w-auto shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all hover:scale-105" asChild>
                                <a href="#contact">
                                    Audit Gratuit
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </a>
                            </Button>
                            <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full w-full sm:w-auto hover:bg-secondary/50" asChild>
                                <a href="#services">
                                    Mes Expertises
                                </a>
                            </Button>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
