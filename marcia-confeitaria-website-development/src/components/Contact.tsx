import { MapPin, Phone, Navigation, Share2, Mail, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="contato" className="py-24 lg:py-32 bg-gradient-to-b from-cream-50 to-cream-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="font-script text-2xl text-rose-warm">Contato</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-chocolate leading-tight mt-1">
            Venha nos <span className="italic text-rose-deep">visitar</span>
          </h2>
          <p className="ornament text-chocolate-light/70 mt-4">
            Estamos prontos para atender você
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Map / location */}
          <div className="lg:col-span-3 bg-white rounded-3xl overflow-hidden border border-cream-200 shadow-lg">
            <div className="relative h-80 lg:h-96 bg-cream-100">
              <iframe
                title="Localização Marcia Confeitaria"
                src="https://www.google.com/maps?q=Av.+Paran%C3%A1,+1358+-+Centro,+Lucas+do+Rio+Verde+-+MT,+78455-000&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
            <div className="p-6 lg:p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-warm/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-rose-warm" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl font-bold text-chocolate">Nosso Endereço</h3>
                  <p className="text-chocolate-light mt-1">
                    Av. Paraná, 1358 - Centro
                    <br />
                    Lucas do Rio Verde - MT, 78455-000
                  </p>
                  <p className="text-sm text-chocolate-light/60 mt-1 font-mono">W3GC+3M Centro</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=Av.+Paran%C3%A1,+1358+-+Centro,+Lucas+do+Rio+Verde+-+MT"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-chocolate text-cream-50 text-sm font-semibold hover:bg-chocolate-light transition-colors"
                    >
                      <Navigation className="w-4 h-4" /> Traçar Rota
                    </a>
                    <a
                      href="https://www.google.com/maps/search/Marcia+Confeitaria+Lucas+do+Rio+Verde"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-chocolate/15 text-chocolate text-sm font-semibold hover:border-rose-warm hover:text-rose-warm transition-colors"
                    >
                      <Share2 className="w-4 h-4" /> Compartilhar
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-3xl p-8 border border-cream-200 shadow-lg">
              <h3 className="font-display text-xl font-bold text-chocolate mb-5">Fale Conosco</h3>

              <a
                href="tel:+5565999145875"
                className="flex items-center gap-4 p-4 rounded-2xl bg-cream-50 hover:bg-cream-100 transition-colors mb-3 group"
              >
                <div className="w-12 h-12 rounded-xl bg-rose-warm/10 flex items-center justify-center flex-shrink-0 group-hover:bg-rose-warm group-hover:text-cream-50 text-rose-warm transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-chocolate-light/70 uppercase tracking-wider">Telefone</p>
                  <p className="font-semibold text-chocolate">(65) 99914-5875</p>
                </div>
              </a>

              <a
                href="https://wa.me/5565999145875"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 transition-colors mb-3 group border border-green-200"
              >
                <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center flex-shrink-0 text-white group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-green-700 uppercase tracking-wider">WhatsApp</p>
                  <p className="font-semibold text-chocolate">(65) 99914-5875</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-cream-50">
                <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center flex-shrink-0 text-gold-dark">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-chocolate-light/70 uppercase tracking-wider">Categoria</p>
                  <p className="font-semibold text-chocolate">Padaria & Confeitaria</p>
                </div>
              </div>
            </div>

            {/* Quick CTA */}
            <div className="bg-gradient-to-br from-rose-warm to-rose-deep rounded-3xl p-8 text-cream-50 relative overflow-hidden">
              <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-white/10 blur-2xl" />
              <div className="relative">
                <p className="font-script text-2xl text-cream-100">Faça já</p>
                <h3 className="font-display text-2xl font-bold mt-1">sua encomenda!</h3>
                <p className="text-cream-100/80 text-sm mt-3">
                  Bolos personalizados, salgados para festas e muito mais. Atendimento rápido pelo
                  WhatsApp.
                </p>
                <a
                  href="https://wa.me/5565999145875"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-cream-50 text-rose-deep font-semibold hover:scale-105 transition-transform"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chamar no WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
