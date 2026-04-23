import { motion } from "framer-motion";

const whatsappLink =
  "https://wa.me/5551995469288?text=Olá%20vim%20pelo%20site%20da%20MW%20Imports%20e%20quero%20mais%20informações%20sobre%20o%20MW%20TurboVac";

function Button({ children }) {
  return (
    <button
      onClick={() => (window.location.href = whatsappLink)}
      className="text-lg px-8 py-5 rounded-2xl shadow-md bg-black text-white hover:opacity-90 transition"
    >
      {children}
    </button>
  );
}

function Card({ children }) {
  return <div className="rounded-2xl shadow-sm bg-white p-6">{children}</div>;
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* HERO */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center py-16"
        >
          <h1 className="text-4xl md:text-6xl font-semibold mb-6 leading-tight">
            Limpeza inteligente, sem esforço
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            O novo padrão de praticidade para manter seu carro e sua casa sempre
            impecáveis.
          </p>
          <Button>Comprar agora</Button>
        </motion.div>

        {/* IMAGEM */}
        <div className="mb-12 rounded-2xl overflow-hidden shadow-lg">
          <img
            src="https://i.postimg.cc/4yNJYGWd/aspirador-png.webp"
            alt="Produto MW Imports"
            className="w-full object-cover"
          />
        </div>

        {/* PROBLEMA */}
        <div className="mb-8">
          <h2 className="text-2xl font-medium mb-3">
            Sujeira onde você menos espera
          </h2>
          <p className="text-gray-600">
            Poeira acumulada, migalhas e cantos difíceis tornam a limpeza
            cansativa e ineficiente.
          </p>
        </div>

        {/* SOLUÇÃO */}
        <div className="mb-10">
          <h2 className="text-2xl font-medium mb-3">
            Uma solução elegante e eficiente
          </h2>
          <p className="text-gray-600">
            O MW TurboVac combina potência e design para entregar uma
            experiência prática e sofisticada.
          </p>
        </div>

        {/* BENEFÍCIOS */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {[
            "Sem fio, mais liberdade",
            "Alta performance de sucção",
            "Design compacto e moderno",
            "Versátil para qualquer ambiente",
          ].map((item, i) => (
            <Card key={i}>{item}</Card>
          ))}
        </div>

        {/* CTA FINAL */}
        <div className="text-center py-12">
          <h2 className="text-2xl font-semibold mb-4">
            Experimente um novo padrão de limpeza
          </h2>
          <Button>Falar no WhatsApp</Button>
        </div>
      </div>
    </div>
  );
}
