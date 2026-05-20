import { Clock, TrendingUp, AlertCircle } from "lucide-react";

const schedule = [
  { day: "Terça-feira", hours: "Fechado", closed: true },
  { day: "Quarta-feira", hours: "07:00 – 19:00", closed: false, open: true },
  { day: "Quinta-feira", hours: "07:00 – 19:00", closed: false },
  { day: "Sexta-feira", hours: "07:00 – 19:00", closed: false },
  { day: "Sábado", hours: "07:00 – 17:00", closed: false },
  { day: "Domingo", hours: "07:00 – 12:00", closed: false },
  { day: "Segunda-feira", hours: "07:00 – 19:00", closed: false },
];

const peakHours = [
  { hour: "06", level: 10 },
  { hour: "07", level: 30 },
  { hour: "08", level: 55 },
  { hour: "09", level: 75 },
  { hour: "10", level: 60 },
  { hour: "11", level: 45 },
  { hour: "12", level: 30 },
  { hour: "13", level: 25 },
  { hour: "14", level: 35 },
  { hour: "15", level: 55 },
  { hour: "16", level: 80 },
  { hour: "17", level: 95 },
  { hour: "18", level: 70 },
  { hour: "19", level: 30 },
  { hour: "20", level: 15 },
  { hour: "21", level: 5 },
];

export default function Hours() {
  return (
    <section className="py-24 lg:py-32 bg-cream-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="font-script text-2xl text-rose-warm">Horários</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-chocolate leading-tight mt-1">
            Quando nos <span className="italic text-rose-deep">visitar</span>
          </h2>
          <p className="ornament text-chocolate-light/70 mt-4">
            Estamos esperando por você
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Schedule */}
          <div className="bg-white rounded-3xl p-8 border border-cream-200 shadow-lg">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-cream-200">
              <div className="w-12 h-12 rounded-xl bg-rose-warm/10 flex items-center justify-center">
                <Clock className="w-6 h-6 text-rose-warm" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-chocolate">Horário de Funcionamento</h3>
                <p className="text-sm text-chocolate-light/70 flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                  Fechado agora · Abre Qua. às 07:00
                </p>
              </div>
            </div>

            <div className="space-y-1">
              {schedule.map((s) => (
                <div
                  key={s.day}
                  className={`flex items-center justify-between py-3 px-4 rounded-xl transition-colors ${
                    s.open ? "bg-green-50 border border-green-100" : "hover:bg-cream-50"
                  }`}
                >
                  <span className={`font-medium ${s.open ? "text-green-700" : "text-chocolate"}`}>
                    {s.day}
                  </span>
                  <span className={`text-sm ${
                    s.closed ? "text-red-500 font-medium" : s.open ? "text-green-700 font-semibold" : "text-chocolate-light"
                  }`}>
                    {s.hours}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-100 flex gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-900">
                <strong>Horários podem variar</strong> em feriados. Consulte pelo WhatsApp antes de
                vir nos visitar.
              </p>
            </div>
          </div>

          {/* Peak hours */}
          <div className="bg-white rounded-3xl p-8 border border-cream-200 shadow-lg">
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-cream-200">
              <div className="w-12 h-12 rounded-xl bg-gold/15 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-gold-dark" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-chocolate">Horários de Pico</h3>
                <p className="text-sm text-chocolate-light/70 mt-0.5">
                  Terças-feiras (baseado em dados do Google)
                </p>
              </div>
            </div>

            {/* Bar chart */}
            <div className="flex items-end justify-between gap-1 h-48 mb-3">
              {peakHours.map((h) => (
                <div key={h.hour} className="flex-1 flex flex-col items-center gap-1 group">
                  <div className="relative w-full flex items-end h-full">
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-rose-warm to-gold transition-all duration-500 group-hover:from-rose-deep group-hover:to-rose-warm relative"
                      style={{ height: `${h.level}%` }}
                    >
                      <div className="absolute -top-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-chocolate text-cream-50 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {h.level}%
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between gap-1 text-xs text-chocolate-light/70">
              {peakHours.filter((_, i) => i % 3 === 0).map((h) => (
                <span key={h.hour}>{h.hour}h</span>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-xl bg-cream-50 border border-cream-200">
              <p className="text-sm text-chocolate-light leading-relaxed">
                <strong className="text-chocolate">💡 Dica:</strong> Para evitar filas, visite-nos
                pela manhã ou início da tarde. Nosso pico de movimento acontece por volta das 17h.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
