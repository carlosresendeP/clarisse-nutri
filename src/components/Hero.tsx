"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-secondary/50 to-background">
            {/* Decorative Elements */}
            <div className="absolute top-20 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />

            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 text-center lg:text-left"
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent text-sm font-semibold tracking-wide mb-6">
                            NUTRIÇÃO PERSONALIZADA
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-serif font-bold text-primary leading-tight mb-6">
                            Transforme sua vida e seu corpo com um <span className="text-accent">Plano Exclusivo</span>
                        </h1>
                        <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                            Chegou a hora de investir na sua saúde com um acompanhamento premium, focado em resultados reais, personalizados e duradouros.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                            <a
                                href="#contact"
                                className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                            >
                                Quero meu plano agora
                            </a>
                            <a
                                href="#about"
                                className="w-full sm:w-auto px-8 py-4 bg-white border border-gray-200 text-foreground rounded-full font-medium hover:bg-gray-50 transition-all"
                            >
                                Conheça a Nutri
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="flex-1 relative"
                    >
                        <div className="relative z-10 w-full max-w-md mx-auto">
                            <div className="absolute inset-0 bg-accent/20 rounded-[2rem] transform rotate-6 translate-x-4 translate-y-4 -z-10" />
                            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[3/4]">
                                {/* Using a placeholder image from Unsplash */}
                                <Image
                                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                    alt="Nutricionista Clarisse Souza"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>

                            {/* Floating Card */}
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 1, duration: 0.5 }}
                                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl items-center hidden gap-4 max-w-xs lg:flex"
                            >
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">
                                    10+
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-foreground">Anos de Experiência</p>
                                    <p className="text-xs text-muted-foreground">Transformando vidas</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
