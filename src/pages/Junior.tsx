import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Junior = () => {
    const categories = [
        {
          title: "Boys Collection",
          image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=800&fit=crop", // Confident boy in stylish outfit
        },
        {
          title: "Girls Edit",
          image: "https://images.unsplash.com/photo-1571210862729-78a52d3779a2?w=800&fit=crop", // Girls Fashion - UPDATED
        },
        {
          title: "Baby Boutique",
          image: "https://images.unsplash.com/photo-1467043153537-a4fba2cd39ef?w=800&fit=crop", // Cute Baby - UPDATED
        },
        {
          title: "Mini Shoes",
          image: "https://images.unsplash.com/photo-1507464098880-e367bc5d2c08?w=800&fit=crop", // Clear sneakers/shoes
        },
        {
          title: "Accessories",
          image: "https://images.unsplash.com/photo-1604467794349-0b74285de7e7?w=800&fit=crop", // Kids Hat/Accessories - FIXED RELOADED
        },
        {
           title: "Adventure Ready",
           image: "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=800&fit=crop" // Kids in Nature - RELOADED
        },
        {
            title: "Play & Fun",
            image: "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?w=800&fit=crop" // Joyful kid engaging with toy/fun
        },
        {
            title: "Party Wear",
            image: "https://images.unsplash.com/photo-1544435253-f0ead49638fa?w=800&fit=crop" // Party Dress/Formal - RELOADED
        }
    ];

    const ages = ["0-2Y", "2-4Y", "4-6Y", "6-8Y", "8-10Y", "10-12Y", "12-14Y"];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      {/* Hero Section - Matching Designers Layout with Junior Aesthetic */}
      <div className="bg-yellow-400 text-slate-900 py-24 md:py-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10 container mx-auto px-4">
           <span className="text-xs font-bold tracking-[0.3em] uppercase mb-4 block text-slate-800">The Kids Edit</span>
           <h1 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter text-indigo-900">
            JUNIOR
           </h1>
           <p className="max-w-2xl mx-auto text-xl font-medium text-slate-800/80">
             Big fashion for little personalities. Trends for ages 0-14.
           </p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-16">
         {/* Categories Grid - Matching Designers Layout */}
         <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            {categories.map((cat, i) => (
                <Link to="/catalog" key={i} className="group block">
                    <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100 mb-4 shadow-md group-hover:shadow-xl transition-all duration-300">
                        <img 
                          src={cat.image} 
                          alt={cat.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                        />
                    </div>
                    <div className="text-center">
                        <h3 className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                            {cat.title}
                        </h3>
                    </div>
                </Link>
            ))}
         </div>

         {/* Shop by Age - Replaces A-Z from Designers */}
         <div className="mt-24 text-center">
            <h3 className="text-2xl font-bold mb-8 text-slate-800">Shop by Age</h3>
            <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
               {ages.map(age => (
                  <Button key={age} variant="outline" className="rounded-full px-8 py-6 text-lg border-2 border-slate-200 hover:border-indigo-500 hover:text-indigo-600 font-bold bg-white">
                     {age}
                  </Button>
               ))}
            </div>
         </div>
      </main>
      <Footer />
    </div>
  );
};

export default Junior;
