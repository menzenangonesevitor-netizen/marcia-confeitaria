import { Heart, Sparkles, Award, ChefHat } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Feito com Amor",
    description: "Cada receita é preparada com carinho e dedicação, como um abraço em forma de sabor.",
  },
  {
    icon: Sparkles,
    title: "Ingredientes Selecionados",
    description: "Usamos apenas ingredientes frescos e de alta qualidade para garantir o melhor sabor.",
  },
  {
    icon: Award,
    title: "Receitas Tradicionais",
    description: "Técnicas artesanais passadas com cuidado, preservando o sabor autêntico de cada preparo.",
  },
  {
    icon: ChefHat,
    title: "Feito à Mão",
    description: "Do recheio à decoração, cada detalhe é produzido manualmente com atenção especial.",
  },
];

export default function About() {
  return (
    <section id="sobre" className="relative py-24 lg:py-32 bg-cream-50 paper-texture">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-chocolate/15 aspect-[4/5]">
              <img
                src="/images/bakery-interior.jpg"
                alt="Interior da Marcia Confeitaria"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-8 -right-4 sm:-right-8 bg-white rounded-2xl shadow-xl p-6 max-w-xs border border-cream-200">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-rose-warm to-rose-deep flex items-center justify-center flex-shrink-0">
                  <span className="font-display text-2xl font-bold text-cream-50">M</span>
                </div>
                <div>
                  <p className="font-script text-xl text-rose-warm leading-none">Tia Márcia</p>
                  <p className="text-sm text-chocolate-light mt-1">Confeiteira há anos, criando memórias através do sabor.</p>
                </div>
              </div>
            </div>
            {/* Decorative */}
            <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full border-4 border-gold/30 -z-10" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full border-4 border-rose-warm/20 -z-10" />
          </div>

          {/* Text side */}
          <div className="space-y-6">
            <div className="inline-block">
              <span className="font-script text-2xl text-rose-warm">Nossa História</span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-chocolate leading-tight mt-1">
                Uma paixão que virou <span className="italic text-rose-deep">tradição</span>
              </h2>
            </div>

            <p className="text-lg text-chocolate-light/80 leading-relaxed">
              A <strong className="text-chocolate">Marcia Confeitaria</strong> nasceu do amor pela arte de fazer
              bolos e salgados que encantam. Localizada no coração de Lucas do Rio Verde, nossa
              confeitaria é o lugar onde receitas caseiras ganham um toque especial.
            </p>

            <p className="text-chocolate-light/70 leading-relaxed">
              Aqui, cada bolo conta uma história, cada salgado é preparado com cuidado e cada cliente
              é recebido como família. Seja para um aniversário, uma reunião ou simplesmente para
              adoçar o dia, temos o sabor perfeito para você.
            </p>

            {/* Rating showcase */}
            <div className="inline-flex items-center gap-4 bg-gradient-to-r from-cream-100 to-cream-200 rounded-2xl px-6 py-4 border border-cream-200">
              <div className="flex -space-x-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-6 h-6 text-gold fill-gold" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <div className="border-l border-chocolate/20 pl-4">
                <p className="font-display font-bold text-chocolate text-xl leading-none">4,7</p>
                <p className="text-xs text-chocolate-light">Avaliação no Google</p>
              </div>
            </div>

            {/* Features grid */}
            <div className="grid sm:grid-cols-2 gap-5 pt-4">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4 p-4 rounded-xl bg-white/60 border border-cream-200 hover:border-rose-warm/30 hover:bg-white transition-all">
                  <div className="w-11 h-11 rounded-xl bg-rose-warm/10 flex items-center justify-center flex-shrink-0">
                    <f.icon className="w-5 h-5 text-rose-warm" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-chocolate">{f.title}</h3>
                    <p className="text-sm text-chocolate-light/70 mt-1">{f.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
