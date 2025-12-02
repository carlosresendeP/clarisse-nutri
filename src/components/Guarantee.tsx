"use client";

import { ShieldCheck } from "lucide-react";

export function Guarantee() {
    return (
        <section className="py-16 bg-primary text-white">
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
                <div className="shrink-0">
                    <ShieldCheck size={80} className="text-accent" />
                </div>
                <div className="max-w-2xl">
                    <h3 className="text-2xl font-bold mb-2">Garantia de Satisfação de 30 Dias</h3>
                    <p className="text-primary-foreground/80 text-lg">
                        Se em 30 dias você não estiver satisfeito com o acompanhamento, devolvemos o valor investido. Sua transformação é a nossa prioridade!
                    </p>
                </div>
            </div>
        </section>
    );
}
