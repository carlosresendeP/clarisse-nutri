"use client";

import { ArrowRight } from "lucide-react";

export function CTA() {
    return (
        <section id="contact" className="py-24 bg-primary relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-8">
                    Comece sua transformação hoje
                </h2>
                <p className="text-xl text-primary-foreground/80 mb-12 max-w-2xl mx-auto">
                    Vagas limitadas! Apenas 10 clientes por mês para garantir um acompanhamento 100% personalizado.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <a
                        href="https://wa.me/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 px-8 py-4 bg-accent text-white rounded-full font-bold text-lg hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                        Agendar minha consulta
                        <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>

                <p className="mt-8 text-sm text-primary-foreground/60">
                    * Atendimento presencial e online para todo o mundo.
                </p>
            </div>
        </section>
    );
}
