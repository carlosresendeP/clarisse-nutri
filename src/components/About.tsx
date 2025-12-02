"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export function About() {
    return (
        <section id="about" className="py-20 bg-primary text-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2 relative">
                        <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
                            <Image
                                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=388&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                alt="Clarisse Souza no consultório"
                                width={600}
                                height={800}
                                className="object-cover w-full h-full"
                            />
                        </div>
                        {/* Decorative background element */}
                        <div className="absolute -top-10 -left-10 w-full h-full border-2 border-accent rounded-2xl -z-0 hidden lg:block"></div>
                    </div>

                    <div className="lg:w-1/2">
                        <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-2 block">
                            Sobre Mim
                        </span>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                            Conheça sua Nutri
                        </h2>
                        <p className="text-primary-foreground/80 text-lg mb-6 leading-relaxed">
                            Olá, seja bem-vindo(a)! Sou a nutricionista Clarisse Souza, e minha missão é transformar vidas e corpos através da nutrição personalizada, criando planos nutricionais exclusivos e sob medida para você.
                        </p>
                        <p className="text-primary-foreground/80 text-lg mb-8 leading-relaxed">
                            Minha trajetória na nutrição começou a partir de um desejo profundo de unir ciência e cuidado humano para impactar positivamente a vida das pessoas. Ao longo da minha carreira, tive o privilégio de ajudar centenas de pacientes a melhorar sua saúde, autoestima e qualidade de vida.
                        </p>

                        <div className="space-y-4 mb-10">
                            {[
                                "Especialista em Nutrição Esportiva",
                                "Pós-graduada em Nutrição Clínica",
                                "Mais de 10 anos de experiência",
                                "Metodologia focada em resultados reais"
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <CheckCircle2 className="text-accent shrink-0" />
                                    <span className="text-white/90">{item}</span>
                                </div>
                            ))}
                        </div>

                        <a
                            href="#contact"
                            className="inline-block px-8 py-4 bg-accent text-white rounded-full font-medium hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl"
                        >
                            Agendar minha consulta
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
