import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Designers = () => {
    // Designer brand data
    const brands = [
        { name: "Gucci", img: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=600&fit=crop" },
        { name: "Prada", img: "https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=600&fit=crop" },
        { name: "Burberry", img: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&fit=crop" },
        { name: "Balenciaga", img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&fit=crop" },
        { name: "Saint Laurent", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&fit=crop" },
        { name: "Versace", img: "https://images.unsplash.com/photo-1560243563-062bfc001d68?w=600&fit=crop" },
        { name: "Tom Ford", img: "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=600&fit=crop" },
        { name: "Valentino", img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=600&fit=crop" }
    ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      {/* Minimalist Hero */}
      <div className="bg-black text-white py-24 md:py-32 text-center relative overflow-hidden">
        <div className="relative z-10 container mx-auto px-4">
           <span className="text-xs font-bold tracking-[0.3em] text-gray-400 uppercase mb-4 block">The Luxury Edit</span>
           <h1 className="text-5xl md:text-8xl font-serif mb-8 tracking-tighter">DESIGNERS</h1>
           <p className="max-w-2xl mx-auto text-xl text-gray-400 font-light">
             The world's most coveted brands, all in one place.
           </p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-16">
         {/* Featured Brands Grid */}
         <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
            {brands.map((brand, i) => (
                <Link to="/catalog" key={i} className="group block">
                    <div className="aspect-[4/5] overflow-hidden bg-gray-100 mb-4 shadow-sm group-hover:shadow-md transition-shadow">
                        <img 
                          src={brand.img} 
                          alt={brand.name} 
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
                        />
                    </div>
                    <div className="text-center">
                        <h3 className="text-xl font-bold uppercase tracking-wider border-b-2 border-transparent group-hover:border-black inline-block pb-1 transition-all">
                            {brand.name}
                        </h3>
                    </div>
                </Link>
            ))}
         </div>

         {/* A-Z Link */}
         <div className="mt-20 text-center">
            <h3 className="text-2xl font-bold mb-6">Looking for more?</h3>
            <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
               {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(letter => (
                  <Button key={letter} variant="outline" size="sm" className="w-10 h-10 p-0 text-muted-foreground hover:text-black hover:border-black">
                     {letter}
                  </Button>
               ))}
            </div>
         </div>
      </main>
      <Footer />
    </div>
  );
};

export default Designers;
