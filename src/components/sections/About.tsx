"use client";

import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const About = () => {
    return (
        <section id="about" className="py-24 bg-background relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-16">

                    {/* Visual Side - Placeholder for Portrait */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full md:w-1/2 relative"
                    >
                        <div className="aspect-[4/5] bg-slate-100 rounded-2xl overflow-hidden relative shadow-2xl">
                            <Image
                                src="/sebastien-pousaz.jpg"
                                alt="Sébastien Pousaz"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>
                        {/* Decorative Element */}
                        <div className="absolute -bottom-6 -right-6 w-3/4 h-3/4 border-2 border-primary/10 rounded-2xl -z-10" />
                    </motion.div>

                    {/* Content Side */}
                    <div className="w-full md:w-1/2 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
                                Sébastien Pousaz
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                                En tant que courtier indépendant, je ne vends pas des produits, je conçois des solutions.
                                Mon objectif est simple : vous offrir la tranquillité d'esprit grâce à une gestion
                                rigoureuse et personnalisée de vos assurances.
                            </p>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Basé en Suisse, je privilégie le contact humain et la relation de confiance sur le long terme.
                                Je suis votre partenaire unique pour naviguer dans la complexité du paysage assurantiel.
                            </p>

                            <div className="pt-8">
                                <Button size="lg" variant="default" className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all" asChild>
                                    <a href="tel:+41796392020" className="flex items-center gap-3">
                                        <Phone className="w-5 h-5" />
                                        +41 79 639 20 20
                                    </a>
                                </Button>
                                <p className="mt-4 text-sm text-muted-foreground pl-4">
                                    Appel direct & non surtaxé
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
