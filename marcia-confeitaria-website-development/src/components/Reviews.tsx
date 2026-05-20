import { Star, Quote } from "lucide-react";

type Review = {
  name: string;
  info: string;
  date: string;
  text: string;
  initial: string;
  rating: number;
};

const reviews: Review[] = [
  {
    name: "SENNA PEREIRA (Cmte SENNA)",
    info: "Local Guide · 257 avaliações · 419 fotos",
    date: "há 3 anos",
    text: "Huuuuunnn!!!! Aqui tem as melhores opções e bolos, risolis as mais deliciosas 😋 produtos de confeitaria.",
    initial: "S",
    rating: 5,
  },
  {
    name: "vanessaceccatto va",
    info: "Local Guide · 36 avaliações · 51 fotos",
    date: "há 3 anos",
    text: "Ah sem dúvidas tudo maravilhoso, delicioso eu amo!",
    initial: "V",
    rating: 5,
  },
  {
    name: "Thiago da rocha Schneider",
    info: "4 avaliações · 3 fotos",
    date: "há 3 anos",
    text: "Muito bom, tia Márcia salvou com os pastelzin ontem kkkkkk",
    initial: "T",
    rating: 5,
  },
  {
    name: "Cliente Google",
    info: "Avaliação verificada",
    date: "",
    text: "Ótimo bolos e salgados.",
    initial: "C",
    rating: 5,
  },
  {
    name: "Cliente Google",
    info: "Avaliação verificada",
    date: "",
    text: "Gostei do bolo e dos quitutes.",
    initial: "C",
    rating: 5,
  },
];

const ratingBars = [
  { stars: 5, count: 13 },
  { stars: 4, count: 3 },
  { stars: 3, count: 1 },
  { stars: 2, count: 0 },
  { stars: 1, count: 0 },
];

export default function Reviews() {
  const maxCount = Math.max(...ratingBars.map((r) => r.count));

  return (
    <section id="avaliacoes" className="py-24 lg:py-32 bg-gradient-to-b from-cream-100 via-cream-50 to-cream-50 relative overflow-hidden">
      <div className="absolute top-10 right-10 font-script text-[12rem] text-rose-warm/5 leading-none select-none pointer-events-none">
        4,7
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="font-script text-2xl text-rose-warm">Avaliações</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-chocolate leading-tight mt-1">
            O que dizem <span className="italic text-rose-deep">sobre nós</span>
          </h2>
          <p className="ornament text-chocolate-light/70 mt-4">
            A satisfação dos nossos clientes é nossa maior recompensa
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 mb-14">
          {/* Rating summary */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-lg border border-cream-200">
            <div className="text-center pb-6 border-b border-cream-200">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-gold/20 to-rose-warm/20 mb-3">
                <span className="font-display text-5xl font-bold text-chocolate">4,7</span>
              </div>
              <div className="flex justify-center gap-0.5 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-sm text-chocolate-light">Baseado em 17 avaliações</p>
              <div className="inline-flex items-center gap-2 mt-2 px-3 py-1 rounded-full bg-cream-100 text-xs text-chocolate-light">
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Avaliações do Google
              </div>
            </div>

            <div className="space-y-3 pt-6">
              {ratingBars.map((bar) => (
                <div key={bar.stars} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-14 flex-shrink-0">
                    <span className="text-sm font-medium text-chocolate">{bar.stars}</span>
                    <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                  </div>
                  <div className="flex-1 h-2 bg-cream-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-gold to-rose-warm rounded-full transition-all duration-1000"
                      style={{ width: `${(bar.count / maxCount) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-chocolate-light w-6 text-right">{bar.count}</span>
                </div>
              ))}
            </div>

            <a
              href="https://www.google.com/maps/search/Marcia+Confeitaria+Lucas+do+Rio+Verde"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-chocolate text-cream-50 font-semibold hover:bg-chocolate-light transition-colors"
            >
              Ver todas no Google
            </a>
          </div>

          {/* Reviews grid */}
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-5">
            {reviews.map((r, i) => (
              <div
                key={i}
                className={`relative bg-white rounded-2xl p-6 border border-cream-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all ${
                  i === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <Quote className="absolute top-4 right-4 w-8 h-8 text-rose-warm/15" />
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-rose-warm to-rose-deep flex items-center justify-center text-cream-50 font-semibold">
                    {r.initial}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-chocolate truncate">{r.name}</p>
                    <p className="text-xs text-chocolate-light/70 truncate">{r.info}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-2">
                  {[...Array(r.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                {r.date && <p className="text-xs text-chocolate-light/60 mb-2">{r.date}</p>}
                <p className="text-chocolate-light/80 leading-relaxed text-sm">{r.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial highlight */}
        <div className="relative bg-gradient-to-br from-rose-warm to-rose-deep rounded-3xl p-10 lg:p-14 text-cream-50 overflow-hidden">
          <div className="absolute top-0 right-0 w-60 h-60 rounded-full bg-white/10 blur-3xl" />
          <Quote className="absolute top-6 left-6 w-16 h-16 text-cream-50/20" />
          <div className="relative max-w-3xl mx-auto text-center">
            <p className="font-display italic text-2xl lg:text-3xl leading-relaxed">
              "Ah sem dúvidas tudo maravilhoso, delicioso eu amo"
            </p>
            <div className="mt-6 flex justify-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold text-gold" />
              ))}
            </div>
            <p className="mt-3 font-script text-xl text-cream-100">— vanessaceccatto va</p>
          </div>
        </div>
      </div>
    </section>
  );
}
