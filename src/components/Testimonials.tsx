"use client";

import Image from "next/image";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Mariana Silva",
        role: "Empresária",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop",
        content: "Eu nunca pensei que uma abordagem tão personalizada faria tanta diferença. Em 3 meses, não só alcancei meus objetivos, como mudei minha relação com a comida.",
    },
    {
        name: "João Pereira",
        role: "Empreendedor",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
        content: "Foi o melhor investimento que fiz na minha saúde. Mais energia, mais disposição e uma transformação que vai além do físico.",
    },
    {
        name: "Carla Mendes",
        role: "Advogada",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop",
        content: "Meu dia a dia é extremamente corrido, e por muito tempo minha alimentação ficou em segundo plano. Quando conheci o programa, tudo mudou.",
    },
];

export function Testimonials() {
    return (
        <section id="testimonials" className="py-20 bg-secondary/30">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
                        Histórias reais de transformação
                    </h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Junte-se a centenas de pessoas que já transformaram suas vidas através da nutrição.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-accent">
                                    <Image
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div>
                                    <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                                    <p className="text-xs text-muted-foreground uppercase tracking-wide">{testimonial.role}</p>
                                </div>
                            </div>
                            <div className="flex gap-1 mb-4 text-accent">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill="currentColor" />
                                ))}
                            </div>
                            <p className="text-foreground/80 italic leading-relaxed">
                                "{testimonial.content}"
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
