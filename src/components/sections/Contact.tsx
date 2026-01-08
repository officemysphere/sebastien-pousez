"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Phone, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const needs = [
    "Privé (Assurances Vie, Ménage)",
    "Entreprise (LPP, RC Pro)",
    "Conseil Financier / Hypothèque",
    "Autre Demande"
];

const Contact = () => {
    const [selectedNeed, setSelectedNeed] = useState<string | null>(null);
    const [focusedField, setFocusedField] = useState<string | null>(null);

    return (
        <section id="contact" className="py-24 bg-[#0B1121] text-white relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:items-center">

                    {/* Left Column: Context & Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-10"
                    >
                        <div>
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                                Discutons de votre projet.
                            </h2>
                            <p className="text-lg text-slate-400 leading-relaxed max-w-lg">
                                Une première consultation pour comprendre vos besoins et vous proposer des solutions concrètes, sans engagement.
                            </p>
                        </div>

                        <div className="space-y-8">
                            <div className="flex items-start space-x-6 group">
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-white/10 transition-colors">
                                    <Phone className="w-6 h-6 text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">Téléphone</p>
                                    <a href="tel:+41796392020" className="text-xl font-medium hover:text-blue-400 transition-colors">
                                        +41 79 639 20 20
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start space-x-6 group">
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-white/10 transition-colors">
                                    <Mail className="w-6 h-6 text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">Email</p>
                                    <a href="mailto:contact@pousaz-courtage.ch" className="text-xl font-medium hover:text-blue-400 transition-colors">
                                        contact@pousaz-courtage.ch
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start space-x-6 group">
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-white/10 transition-colors">
                                    <MapPin className="w-6 h-6 text-blue-400" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">Zone d'activité</p>
                                    <p className="text-xl font-medium">
                                        Vaud, Valais & Genève
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: High-End Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-5 md:p-8 lg:p-10 shadow-2xl"
                    >
                        <form className="space-y-6 md:space-y-8">

                            {/* Needs Selector */}
                            <div className="space-y-4">
                                <label className="text-sm font-medium text-slate-400 uppercase tracking-wide">Je souhaite discuter de :</label>
                                <div className="flex flex-wrap gap-2 md:gap-3">
                                    {needs.map((need) => (
                                        <button
                                            key={need}
                                            type="button"
                                            onClick={() => setSelectedNeed(need)}
                                            className={cn(
                                                "px-3 py-2 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 border",
                                                selectedNeed === need
                                                    ? "bg-blue-500 border-blue-500 text-white shadow-lg shadow-blue-500/25"
                                                    : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/20"
                                            )}
                                        >
                                            {need}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                                <div className="space-y-2">
                                    <div className={cn(
                                        "relative group px-3 py-2.5 md:px-4 md:py-3 bg-white/5 rounded-xl border transition-all duration-300",
                                        focusedField === 'name' ? "border-blue-500 bg-white/10 ring-1 ring-blue-500/20" : "border-white/10 hover:border-white/20"
                                    )}>
                                        <label htmlFor="name" className="block text-[10px] md:text-xs text-slate-400 mb-1">Nom Complet</label>
                                        <input
                                            type="text"
                                            id="name"
                                            onFocus={() => setFocusedField('name')}
                                            onBlur={() => setFocusedField(null)}
                                            className="w-full bg-transparent border-none text-white placeholder-slate-500 focus:ring-0 text-sm md:text-base p-0"
                                            placeholder="Sébastien Pousaz"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className={cn(
                                        "relative group px-3 py-2.5 md:px-4 md:py-3 bg-white/5 rounded-xl border transition-all duration-300",
                                        focusedField === 'email' ? "border-blue-500 bg-white/10 ring-1 ring-blue-500/20" : "border-white/10 hover:border-white/20"
                                    )}>
                                        <label htmlFor="email" className="block text-[10px] md:text-xs text-slate-400 mb-1">Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            onFocus={() => setFocusedField('email')}
                                            onBlur={() => setFocusedField(null)}
                                            className="w-full bg-transparent border-none text-white placeholder-slate-500 focus:ring-0 text-sm md:text-base p-0"
                                            placeholder="exemple@email.com"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className={cn(
                                    "relative group px-3 py-2.5 md:px-4 md:py-3 bg-white/5 rounded-xl border transition-all duration-300",
                                    focusedField === 'message' ? "border-blue-500 bg-white/10 ring-1 ring-blue-500/20" : "border-white/10 hover:border-white/20"
                                )}>
                                    <label htmlFor="message" className="block text-[10px] md:text-xs text-slate-400 mb-1">Message (Optionnel)</label>
                                    <textarea
                                        id="message"
                                        rows={3}
                                        onFocus={() => setFocusedField('message')}
                                        onBlur={() => setFocusedField(null)}
                                        className="w-full bg-transparent border-none text-white placeholder-slate-500 focus:ring-0 text-sm md:text-base p-0 resize-none"
                                        placeholder="Comment puis-je vous aider ?"
                                    />
                                </div>
                            </div>

                            <Button size="lg" className="w-full h-12 md:h-14 text-base md:text-lg bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-xl shadow-blue-500/20 hover:scale-[1.02] transition-all">
                                Envoyer ma demande
                                <Send className="w-4 h-4 md:w-5 md:h-5 ml-2" />
                            </Button>

                            <div className="flex items-center justify-center gap-2 text-xs text-slate-500 mt-4">
                                <CheckCircle2 className="w-3 h-3 text-green-500" />
                                <span>Vos données sont confidentielles et sécurisées.</span>
                            </div>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
