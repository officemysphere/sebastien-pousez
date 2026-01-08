"use client";

import { Heart, Briefcase, Umbrella, Home, Users, Landmark, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const services = [
    {
        title: "Vie & Prévoyance",
        description: "Anticiper pour mieux vivre. Solutions complètes pour le 3ème pilier et l'assurance vie, adaptées à votre parcours de vie et à vos objectifs de retraite.",
        icon: Users,
    },
    {
        title: "Entreprises (LPP)",
        description: "Une expertise pointue pour les PME et indépendants. Optimisation des plans de prévoyance professionnelle (2ème pilier) et audit de portefeuilles collectifs.",
        icon: Briefcase,
    },
    {
        title: "Assurance Santé",
        description: "Navigation simplifiée dans le système suisse. Comparatifs neutres pour l'assurance de base (LAMal) et conseils stratégiques pour les complémentaires (LCA).",
        icon: Heart,
    },
    {
        title: "Responsabilité Civile & Ménage",
        description: "La protection essentielle. Couverture des risques quotidiens, responsabilité civile privée, et assurance ménage pour une sérénité totale.",
        icon: Umbrella,
    },
    {
        title: "Patrimoine & Financement",
        description: "Bâtir et protéger. Assurance bâtiments, hypothèques et conseils en financement immobilier pour valoriser votre patrimoine durablement.",
        icon: Landmark,
    },
];

const Services = () => {
    return (
        <section id="services" className="py-32 bg-background">
            <div className="container mx-auto px-6">

                {/* Section Header */}
                <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-border pb-8">
                    <div className="max-w-xl">
                        <span className="text-secondary-foreground/60 font-medium tracking-wider uppercase text-sm mb-4 block">Expertises</span>
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                            Domaines d'Intervention
                        </h2>
                    </div>
                    <p className="max-w-md text-muted-foreground text-lg leading-relaxed text-right md:text-left">
                        Une approche holistique pour couvrir l'ensemble de vos besoins, personnels et professionnels.
                    </p>
                </div>

                {/* List Layout */}
                <div className="flex flex-col">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className="group border-b border-border py-12 flex flex-col md:flex-row gap-8 md:items-start transition-all duration-500 hover:bg-secondary/20 -mx-6 px-6 rounded-xl"
                        >
                            {/* Title & Icon Column */}
                            <div className="w-full md:w-1/3 flex items-center gap-4">
                                <div className="p-3 bg-secondary rounded-lg text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-500">
                                    <service.icon size={28} strokeWidth={1.5} />
                                </div>
                                <h3 className="text-2xl md:text-3xl font-semibold text-foreground">{service.title}</h3>
                            </div>

                            {/* Description Column */}
                            <div className="w-full md:w-1/2 md:pl-8">
                                <p className="text-lg text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-500">
                                    {service.description}
                                </p>
                            </div>

                            {/* Action Column */}
                            <div className="w-full md:w-1/6 flex justify-end items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-4 group-hover:translate-x-0">
                                <div className="p-4 rounded-full border border-border bg-background">
                                    <ArrowUpRight className="w-6 h-6 text-foreground" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Services;
