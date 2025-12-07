

import Script from 'next/script';

export function ContactWhatsapp() {
    return (
        // <div className="fixed bottom-7 right-7 z-50 flex items-center gap-2 group">
        //     <p className="bg-gray-600 px-2 py-1 rounded-full font-semibold text-sm text-white hidden opacity-0 group-hover:block group-hover:translate-x-0 group-hover:opacity-100 transition-all">Fale Comigo</p>
            
        //     <div className="bg-green-400 w-16 h-16 rounded-full flex items-center justify-center">
        //         <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
        //             <MessageCircle size={34} color="white" />
        //         </a>
        //     </div>
        // </div>

        <div>
            {/* Script principal do WebChat do Botpress */}
            <Script 
                src="https://cdn.botpress.cloud/webchat/v3.4/inject.js" 
                strategy="afterInteractive" // Carrega após a página ser interativa
                id="botpress-inject-script"
            />

            {/* Script de Configuração do Botpress (configuração específica do seu bot) */}
            <Script 
                src="https://files.bpcontent.cloud/2025/12/06/16/20251206163658-OG5G6YQ1.js" 
                strategy="lazyOnload" // Carrega em baixa prioridade para não bloquear o conteúdo principal
                defer
                id="botpress-config-script"
            />
        </div>
    );
}
