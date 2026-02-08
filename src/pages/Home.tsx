import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section - Winter Edit 25/26 */}
      <section className="relative h-[85vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" 
            alt="Winter Edit Hero" 
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white space-y-6 px-4">
          <h1 className="text-5xl md:text-7xl font-serif tracking-wide">WINTER EDIT 25/26</h1>
          <p className="max-w-2xl text-lg md:text-xl font-light tracking-wide opacity-90">
            Blucheez Winter Edit 25/26 blends structure, comfort and quiet sophistication. 
            With refined layers, timeless silhouettes, and muted tones.
          </p>
          <div className="flex gap-4 pt-4">
            <Link to="/men">
              <Button className="bg-white text-black hover:bg-zinc-200 rounded-none px-8 py-6 text-sm tracking-widest uppercase">
                Shop Men
              </Button>
            </Link>
            <Link to="/women">
              <Button className="bg-transparent border border-white text-white hover:bg-white hover:text-black rounded-none px-8 py-6 text-sm tracking-widest uppercase">
                Shop Women
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Uncover Latest Styles - Product Grid */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-serif uppercase tracking-widest text-zinc-800">Uncover Latest Styles</h2>
          <div className="w-12 h-0.5 bg-black mx-auto mt-4"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500&auto=format&fit=crop&q=60",
            "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&auto=format&fit=crop&q=60"
          ].map((src, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="relative overflow-hidden aspect-[3/4] mb-3 bg-zinc-100">
                <img src={src} alt="T-Shirt" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <h3 className="text-xs uppercase tracking-wide text-zinc-500">Premium Cotton</h3>
              <p className="text-sm font-medium">Drop Shoulder T-Shirt</p>
              <p className="text-sm text-zinc-500">£24.00</p>
            </div>
          ))}
        </div>
      </section>

      {/* Signature Fragrance */}
      <section className="relative w-full h-[600px] overflow-hidden">
         <img 
            src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?q=80&w=2070&auto=format&fit=crop" 
            alt="Fragrance" 
            className="w-full h-full object-cover"
          />
        <div className="absolute inset-0 bg-black/20 md:bg-transparent md:bg-gradient-to-r md:from-transparent md:via-black/10 md:to-black/60" />
        <div className="absolute inset-0 flex items-center justify-center md:justify-end px-8 md:px-24">
          <div className="text-center md:text-right text-white max-w-lg">
             <h2 className="text-4xl md:text-5xl font-serif mb-4">SIGNATURE FRAGRANCE</h2>
             <p className="mb-8 text-lg opacity-90 italic">Scent of a Summer... Italian Holiday Bottled.</p>
             <div className="flex gap-4 justify-center md:justify-end">
                <Button className="bg-white/20 backdrop-blur-md border border-white hover:bg-white hover:text-black transition-colors rounded-none">FOR HER</Button>
                <Button className="bg-white/20 backdrop-blur-md border border-white hover:bg-white hover:text-black transition-colors rounded-none">FOR HIM</Button>
             </div>
          </div>
        </div>
      </section>

      {/* Belwari & Black Luxury Split */}
      <section className="w-full grid grid-cols-1 md:grid-cols-2">
        <div className="relative h-[600px] overflow-hidden group bg-emerald-950">
          <img 
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1964&auto=format&fit=crop" 
            alt="Belwari Collection" 
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-colors" />
          <div className="absolute bottom-16 left-12 text-white z-10">
            <div className="mb-4 fade-in-up duration-700">
               <span className="font-serif italic text-4xl tracking-wider">Belwari</span>
               <span className="block text-[0.6rem] tracking-[0.4em] uppercase opacity-90 mt-2 text-emerald-100">by Blucheez</span>
            </div>
            <p className="mb-8 opacity-90 text-sm tracking-wide max-w-xs leading-relaxed font-light text-zinc-100">
              Immerse in timeless luxury with elegant Jamdani sarees. A celebration of heritage and grace.
            </p>
            <Button className="bg-white/10 backdrop-blur-md border border-white/40 hover:bg-white hover:text-black hover:border-white rounded-none px-10 py-6 text-xs tracking-[0.2em] transform transition-all duration-500">
              EXPLORE COLLECTION
            </Button>
          </div>
        </div>
        <div className="relative h-[600px] overflow-hidden group bg-zinc-950">
          <img 
            src="https://images.unsplash.com/photo-1504194921103-f8b80cadd5e4?q=80&w=2070&auto=format&fit=crop" 
            alt="Black Luxury Collection" 
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
           <div className="absolute bottom-16 right-12 text-white text-right z-10">
            <div className="mb-6 fade-in-up duration-700 delay-100">
               <div className="flex items-center justify-end gap-3 mb-2">
                  <span className="text-xl tracking-tighter font-bold">BLUCHEEZ</span>
                  <span className="h-6 w-[1px] bg-white/60"></span>
                  <span className="font-serif text-3xl">BLACK</span>
               </div>
               <p className="text-[0.6rem] uppercase tracking-[0.3em] opacity-80">Redefining Luxury. Exclusively.</p>
            </div>
            
            <div className="flex gap-4 justify-end items-center">
               <Button className="bg-transparent border border-white/40 hover:bg-white hover:text-black rounded-none px-8 py-6 text-xs tracking-widest transition-all hover:px-10">FOR HER</Button>
               <Button className="bg-white text-black hover:bg-zinc-200 rounded-none border border-transparent px-8 py-6 text-xs tracking-widest transition-all hover:px-10">FOR HIM</Button>
            </div>
          </div>
        </div>
      </section>

       {/* Category Grid */}
      <section className="container mx-auto px-4 py-16">
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: "MEN'S JACKETS", img: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=800&q=80" },
              { title: "SWEATERS", img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&q=80" },
              { title: "OVERSHIRT", img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&q=80" },
              { title: "WOMEN'S JACKETS", img: "https://images.unsplash.com/photo-1554568218-0f1715e72254?w=800&q=80" }
            ].map((item, i) => (
               <div key={i} className="relative h-[500px] group overflow-hidden cursor-pointer">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6">
                     <h3 className="text-white text-xl font-bold tracking-widest uppercase">{item.title}</h3>
                  </div>
               </div>
            ))}
         </div>
      </section>

      {/* Winter Edit - Editorial */}
      <section className="relative w-full h-[700px] overflow-hidden">
         <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop" alt="Winter Edit" className="w-full h-full object-cover object-center" />
         <div className="absolute inset-0 bg-black/20" />
         <div className="absolute top-1/2 left-12 -translate-y-1/2 text-white">
            <h2 className="text-6xl font-serif mb-6 drop-shadow-lg">WINTER EDIT</h2>
            <div className="flex gap-4">
               <Button className="bg-white/30 backdrop-blur-md hover:bg-white hover:text-black border border-white rounded-none px-8">FOR HER</Button>
               <Button className="bg-white/30 backdrop-blur-md hover:bg-white hover:text-black border border-white rounded-none px-8">FOR HIM</Button>
            </div>
         </div>
      </section>

      {/* Trench Coat Section */}
      <section className="w-full bg-[#A89F91] py-20">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
               <div className="space-y-6 text-white pl-8">
                  <h2 className="text-5xl font-serif tracking-wide">TRENCH COAT</h2>
                  <p className="text-lg opacity-90 leading-relaxed max-w-md">
                     The definitive staple for the season. Structured shoulders, fluid drapes, and timeless beige tones define our new collection.
                  </p>
                  <div className="flex gap-4 pt-4">
                      <Button className="bg-black text-white hover:bg-zinc-800 rounded-none w-32">FOR HER</Button>
                      <Button className="bg-transparent border border-white text-white hover:bg-white hover:text-black rounded-none w-32">FOR HIM</Button>
                  </div>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <img src="https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&q=80" alt="Trench 1" className="w-full h-[400px] object-cover" />
                  <img src="https://images.unsplash.com/photo-1591369822096-35f986634544?w=600&q=80" alt="Trench 2" className="w-full h-[400px] object-cover mt-12" />
               </div>
            </div>
         </div>
      </section>

       {/* Showstoppers - Dark Mode */}
      <section className="w-full bg-zinc-950 py-24 text-white">
          <div className="container mx-auto px-4 text-center mb-16">
             <h2 className="text-3xl font-serif uppercase tracking-[0.2em] mb-4">Showstoppers</h2>
             <div className="w-24 h-px bg-zinc-700 mx-auto" />
          </div>
          <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-1">
                 <div className="col-span-1 md:col-span-2 relative h-[600px] group overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=2070&auto=format&fit=crop" alt="Showstopper Main" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
                    <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black via-black/50 to-transparent">
                       <h3 className="text-2xl font-serif mb-2">Evening Elegance</h3>
                       <Button variant="link" className="text-white p-0 h-auto underline decoration-1 underline-offset-4">Shop the Look</Button>
                    </div>
                 </div>
                 <div className="relative h-[600px] group overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=1974&auto=format&fit=crop" alt="Showstopper Side" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
                     <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black via-black/50 to-transparent">
                       <h3 className="text-2xl font-serif mb-2">Midnight Velvet</h3>
                       <Button variant="link" className="text-white p-0 h-auto underline decoration-1 underline-offset-4">Shop the Look</Button>
                    </div>
                 </div>
              </div>
          </div>
      </section>

      {/* Accessories Banner */}
      <section className="relative h-[500px] w-full">
         <img src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=2066&auto=format&fit=crop" alt="Accessories" className="w-full h-full object-cover" />
         <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
             <div className="text-center text-white border border-white/30 p-12 backdrop-blur-sm bg-black/20">
                <p className="text-sm tracking-widest uppercase mb-2">Complete Your Look</p>
                <h2 className="text-4xl font-serif mb-6">ACCESSORIES</h2>
                <Button className="bg-white text-black hover:bg-zinc-200 rounded-none px-8">VIEW COLLECTION</Button>
             </div>
         </div>
      </section>

      {/* Inspired by Blucheez - Blog Grid */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-serif text-zinc-600 mb-8 tracking-wide">Inspired by Blucheez</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {[
              { title: "Rabbil", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80" },
              { title: "Rehan", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80" },
              { title: "Tasnia Farin", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80" }
           ].map((item, i) => (
              <div key={i} className="group cursor-pointer">
                 <div className="overflow-hidden mb-4">
                    <img src={item.img} alt={item.title} className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-500" />
                 </div>
                 <p className="text-zinc-500 text-sm">{item.title}</p>
              </div>
           ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mx-auto px-4 py-16 text-center max-w-2xl">
         <h2 className="text-2xl font-serif mb-4">Subscribe to Our Newsletter</h2>
         <p className="text-zinc-500 text-sm mb-8">Subscribe to our newsletter allows you access to or what we do and our corporate activities.</p>
         <div className="flex gap-2">
            <input type="email" placeholder="Your email add res..." className="flex-1 border border-zinc-300 px-4 py-2 text-sm focus:outline-none focus:border-black" />
            <Button className="bg-black text-white hover:bg-zinc-800 rounded-none px-8">Subscribe</Button>
         </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
