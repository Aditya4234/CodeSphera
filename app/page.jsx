import Link from "next/link";

export default function Home() {
  return (
    <div className="container mx-auto px-6">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 flex flex-col items-center text-center">
        <div className="inline-block px-4 py-1 rounded-full glass border-primary/20 text-primary text-xs font-bold mb-6 animate-pulse">
          OPEN FOR NEW PROJECTS
        </div>
        <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-8">
          Elevate Your Digital <br />
          <span className="text-gradient">Experience with CodeSphere</span>
        </h1>
        <p className="text-zinc-400 text-lg lg:text-xl max-w-2xl mb-12">
          We blend advanced technology with premium aesthetics to build applications that don't just work—they inspire.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/contact" className="btn-premium">
            Work With Us
          </Link>
          <Link href="/about" className="glass px-8 py-3 rounded-full font-bold hover:bg-white/5 transition-all">
            See Our Work
          </Link>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Custom Software", desc: "Tailored solutions for your unique business needs." },
            { title: "Premium Design", desc: "Interfaces that captivate and engage your audience." },
            { title: "Scalable Clouds", desc: "Robust infrastructure that grows with your vision." }
          ].map((feature, i) => (
            <div key={i} className="glass p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-bold mb-6">
                0{i + 1}
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-zinc-500">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
