import { Star, MapPin, Clock, MessageCircle, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-cream-50 via-cream-100 to-cream-200 paper-texture" />
        <img
          src="/images/hero-cake.jpg"
          alt="Bolo artesanal Marcia Confeitaria"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-cream-50/95 via-cream-50/80 to-cream-100/70" />
      </div>

      {/* Decorative floating elements */}
      <div className="absolute top-32 right-10 w-24 h-24 rounded-full bg-rose-warm/10 blur-2xl animate-float" />
      <div className="absolute bottom-32 left-10 w-40 h-40 rounded-full bg-gold/10 blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div className="space-y-7 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur border border-cream-200 shadow-sm">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-gold text-gold" />
                <span className="font-semibold text-chocolate">4,7</span>
              </div>
              <span className="w-1 h-1 rounded-full bg-chocolate/30" />
              <span className="text-sm text-chocolate-light">17 avaliações no Google</span>
            </div>

            <div className="space-y-4">
              <p className="font-script text-3xl text-rose-warm">Bem-vindo à</p>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-chocolate leading-[1.05]">
                Marcia
                <br />
                <span className="italic text-rose-deep">Confeitaria</span>
              </h1>
              <p className="text-lg text-chocolate-light/80 max-w-xl leading-relaxed">
                Bolos artesanais, salgados crocantes e delícias feitas com amor em cada
                detalhe. Sabor que conquista Lucas do Rio Verde há anos.
              </p>
            </div>

            {/* Quick info badges */}
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-cream-200 text-sm text-chocolate-light shadow-sm">
                <MapPin className="w-4 h-4 text-rose-warm" />
                Centro, Lucas do Rio Verde - MT
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-warm/10 border border-rose-warm/20 text-sm text-rose-deep font-medium">
                <Clock className="w-4 h-4" />
                Abre Qua. às 07:00
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="https://wa.me/5565999145875"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-rose-warm to-rose-deep text-cream-50 font-semibold shadow-lg shadow-rose-warm/30 hover:shadow-xl hover:scale-105 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                Fazer Encomenda
              </a>
              <a
                href="#cardapio"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border-2 border-chocolate/10 text-chocolate font-semibold hover:border-rose-warm hover:text-rose-warm transition-all"
              >
                Ver Cardápio
              </a>
            </div>
          </div>

          {/* Image showcase */}
          <div className="relative animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative aspect-[4/5] max-w-md mx-auto">
              {/* Main image */}
              <div className="absolute inset-0 rounded-[2rem] overflow-hidden shadow-2xl shadow-chocolate/20 rotate-2 hover:rotate-0 transition-transform duration-500">
                <img
                  src="/images/bolo-aniversario.jpg"
                  alt="Bolo decorado"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Secondary floating image */}
              <div className="absolute -bottom-6 -left-6 w-44 h-44 rounded-2xl overflow-hidden shadow-xl shadow-chocolate/20 border-4 border-cream-50 -rotate-6 hover:rotate-0 transition-transform duration-500">
                <img
                  src="/images/salgados.jpg"
                  alt="Salgados"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Badge */}
              <div className="absolute -top-4 -right-4 bg-cream-50 rounded-2xl shadow-xl p-4 border border-cream-200 rotate-6">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                    <Star className="w-5 h-5 text-white fill-white" />
                  </div>
                  <div>
                    <p className="text-xs text-chocolate-light">Avaliação</p>
                    <p className="font-display font-bold text-chocolate text-lg leading-none">4,7 / 5</p>
                  </div>
                </div>
              </div>
              {/* Decorative text */}
              <div className="absolute -bottom-2 right-8 font-script text-4xl text-rose-warm rotate-[-8deg] pointer-events-none">
                feito com amor
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2 text-chocolate-light/60">
          <span className="text-xs uppercase tracking-widest">Role para descobrir</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
