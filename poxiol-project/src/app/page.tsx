import Image from "next/image";

export default function HomePage() {
  const products = [
    { id: 1, name: "Pro Soccer Jersey - America Edition", image: "/images/soccer-1.jpg", category: "Soccer Wear" },
    { id: 2, name: "Performance Kit - Costa Rica", image: "/images/soccer-2.jpg", category: "Soccer Wear" },
    { id: 3, name: "Elite Team Kit - Croatia", image: "/images/soccer-3.jpg", category: "Soccer Wear" },
    { id: 4, name: "National Series - Portugal", image: "/images/soccer-4.jpg", category: "Soccer Wear" },
  ];

  return (
    <main className="min-h-screen bg-black text-white selection:bg-orange-500 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative w-10 h-10">
              <Image src="/images/logo.png" alt="POXIOL Logo" fill className="object-contain" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase">POXIOL</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-zinc-400">
            <a href="#" className="hover:text-orange-500 transition-colors">Catalog</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Team Store</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Customizer</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Contact</a>
          </div>
          <button className="px-5 py-2 rounded-full bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold uppercase tracking-tighter transition-all">
            Start Order
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-full h-full">
           <div className="absolute inset-0 bg-gradient-to-b from-orange-600/10 to-transparent" />
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-7xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-6">
              Empowering <span className="text-orange-500">Athletes</span> Worldwide.
            </h1>
            <p className="text-xl text-zinc-400 mb-10 max-w-xl font-medium">
              High-performance custom team wear for professional clubs and amateur teams. 
              Designed for speed, built for endurance.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-orange-500 hover:text-white transition-all">
                Browse 2026 Collection
              </button>
              <button className="px-8 py-4 border border-white/20 font-bold uppercase tracking-widest text-sm hover:bg-white/10 transition-all">
                Download Catalog
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-24 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-4xl font-black uppercase tracking-tighter">New Arrivals</h2>
              <p className="text-zinc-500 mt-2">Latest from our soccer collection</p>
            </div>
            <a href="#" className="text-sm font-bold uppercase tracking-widest text-orange-500 hover:text-orange-400 transition-colors">
              View All Products &rarr;
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <div key={product.id} className="group cursor-pointer">
                <div className="relative aspect-[3/4] overflow-hidden bg-zinc-900 border border-white/5">
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <button className="w-full py-3 bg-white text-black text-xs font-black uppercase tracking-widest">
                      Quick View
                    </button>
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-[10px] font-bold text-orange-500 uppercase tracking-[0.2em] mb-1 block">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-bold tracking-tight group-hover:text-orange-500 transition-colors uppercase">
                    {product.name}
                  </h3>
                  <p className="text-zinc-500 text-sm mt-1">Customizable Design</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="relative w-8 h-8">
                <Image src="/images/logo.png" alt="POXIOL Logo" fill className="object-contain" />
              </div>
              <span className="text-xl font-black tracking-tighter uppercase">POXIOL</span>
            </div>
            <p className="text-zinc-500 max-w-sm mb-8">
              Leading manufacturer of professional basketball, soccer, and training wear. 
              Delivering high-quality athletic gear to teams across 50+ countries.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-white mb-6">Categories</h4>
            <ul className="space-y-4 text-sm text-zinc-500 font-medium">
              <li><a href="#" className="hover:text-orange-500">Soccer Kits</a></li>
              <li><a href="#" className="hover:text-orange-500">Basketball Wear</a></li>
              <li><a href="#" className="hover:text-orange-500">Training Gear</a></li>
              <li><a href="#" className="hover:text-orange-500">Accessories</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-white mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-zinc-500 font-medium">
              <li><a href="#" className="hover:text-orange-500">About Us</a></li>
              <li><a href="#" className="hover:text-orange-500">Contact</a></li>
              <li><a href="#" className="hover:text-orange-500">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-orange-500">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4 text-zinc-600 text-[10px] font-bold uppercase tracking-widest">
          <p>© 2026 POXIOL SPORTSWEAR. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
            <a href="#">Facebook</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
