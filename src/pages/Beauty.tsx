import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Beauty = () => {
  const categories = [
    {
      title: "Luxury Fragrance",
      image: "https://images.unsplash.com/photo-1583467875263-d50dec37a88c?w=800&fit=crop", // Updated Perfume
      subtitle: "Scents that captivate"
    },
    {
      title: "Premium Make-up",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800&h=1000&fit=crop",
      subtitle: "Artistry essentials"
    },
    {
      title: "Advanced Skincare",
      image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=800&fit=crop", // Updated Skincare
      subtitle: "Radiant, healthy skin"
    },
    {
      title: "Men's Grooming",
      image: "https://images.unsplash.com/photo-1621600411688-4be93cd68504?w=800&h=1000&fit=crop",
      subtitle: "Refined daily rituals"
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full bg-neutral-100 flex items-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
           <img 
            src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=1600&fit=crop" 
            alt="Beauty Hero"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-xl bg-white/30 backdrop-blur-md p-8 md:p-12 rounded-sm border border-white/20">
            <h1 className="text-4xl md:text-6xl font-serif text-slate-900 mb-6 tracking-tight">
              The Beauty Hall
            </h1>
            <p className="text-lg md:text-xl text-slate-800 mb-8 font-light">
              Explore our curated collection of world-class cosmetics, skincare, and fragrances.
            </p>
            <div className="flex gap-4">
              <Link to="/catalog">
                <Button size="lg" className="bg-slate-900 text-white hover:bg-slate-800 rounded-none px-8">
                  Shop All Beauty
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-16 flex-grow">
        <section className="mb-20">
          <div className="flex flex-col md:flex-row justify-between items-end mb-8">
            <div>
               <h2 className="text-3xl font-bold mb-2">Editor's Picks</h2>
               <p className="text-muted-foreground">Trending across the beauty world this week.</p>
            </div>
            <Link to="/catalog" className="hidden md:block">
              <Button variant="link" className="text-slate-900 hover:no-underline hover:opacity-70">View All Arrivals &rarr;</Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
             {categories.map((cat, i) => (
                <Link to="/catalog" key={i} className="group cursor-pointer">
                  <div className="overflow-hidden mb-4 relative aspect-[4/5]">
                    <img 
                      src={cat.image} 
                      alt={cat.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                  </div>
                  <h3 className="text-lg font-medium group-hover:text-amber-700 transition-colors uppercase tracking-wide">{cat.title}</h3>
                  <p className="text-sm text-muted-foreground">{cat.subtitle}</p>
                </Link>
             ))}
          </div>
          <div className="mt-6 md:hidden">
            <Link to="/catalog">
               <Button variant="outline" className="w-full">View All Arrivals</Button>
            </Link>
          </div>
        </section>

        {/* Feature Brand Section */}
        <section className="bg-slate-900 text-white rounded-sm overflow-hidden grid grid-cols-1 md:grid-cols-2">
            <div className="p-12 flex flex-col justify-center items-start">
               <span className="text-amber-400 font-bold tracking-widest text-xs mb-4 uppercase">Brand Focus</span>
               <h2 className="text-4xl font-serif mb-6">Charlotte's World</h2>
               <p className="text-gray-300 mb-8 leading-relaxed">
                 Step into the magical world of Charlotte Tilbury. Discover the secrets to red carpet beauty and finding your perfect match.
               </p>
               <Link to="/catalog">
                 <Button className="bg-white text-black hover:bg-gray-100 rounded-none px-8">Dispatch Discover</Button>
               </Link>
            </div>
            <div className="relative h-64 md:h-auto bg-slate-800">
               <img 
                 src="https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=800&fit=crop" 
                 alt="Brand focus" 
                 className="absolute inset-0 w-full h-full object-cover opacity-90"
               />
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Beauty;
