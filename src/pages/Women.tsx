import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Women = () => {
  const categories = [
    {
      title: "New In",
      image: "https://images.unsplash.com/photo-1549488497-293d83d16688?w=800&h=1000&fit=crop",
    },
    {
      title: "Dresses",
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=1000&fit=crop",
    },
    {
      title: "Handbags",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&h=1000&fit=crop",
    },
    {
      title: "Footwear",
      image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&h=1000&fit=crop",
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <div className="relative h-[70vh] w-full flex items-center justify-center overflow-hidden">
        {/* Fallback image if video fails or is not provided */}
        <div className="absolute inset-0 w-full h-full">
            <img 
                src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&fit=crop" 
                className="w-full h-full object-cover opacity-90" 
                alt="Women Hero" 
            />
        </div>
        <div className="absolute inset-0 bg-black/20" />
        
        <div className="relative z-10 text-center text-white space-y-6">
          <h1 className="text-6xl md:text-8xl font-serif tracking-tighter">
            Elegance <br/><span className="italic font-light">Redefined</span>
          </h1>
          <Link to="/catalog">
             <Button className="bg-white text-black hover:bg-gray-200 rounded-full px-10 py-6 text-lg">
               View Campaign
             </Button>
          </Link>
        </div>
      </div>

      <main className="container mx-auto px-4 py-16">
        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
           {categories.map((cat, i) => (
             <Link to="/catalog" key={i} className="group relative aspect-[3/4] overflow-hidden block">
                <img 
                  src={cat.image} 
                  alt={cat.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                <div className="absolute bottom-8 left-0 right-0 text-center">
                   <span className="bg-white/90 backdrop-blur px-6 py-2 text-sm font-bold uppercase tracking-widest text-black group-hover:bg-white transition-colors">
                     {cat.title}
                   </span>
                </div>
             </Link>
           ))}
        </div>

        {/* Editorial Section */}
        <section className="flex flex-col md:flex-row gap-12 items-center mb-16 px-4 md:px-12">
           <div className="flex-1 space-y-6">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Trend Report</span>
              <h2 className="text-4xl md:text-5xl font-serif">The Power Suit</h2>
              <p className="text-xl text-gray-600 font-light leading-relaxed">
                Command attention this season with sharp tailoring and bold silhouettes. 
                From oversized blazers to wide-leg trousers, reframe your workwear wardrobe.
              </p>
              <Link to="/catalog" className="inline-block border-b border-black pb-1 hover:text-gray-600 transition-colors">
                 Read the Edit
              </Link>
           </div>
           <div className="flex-1 w-full">
              <img 
                src="https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=1000&fit=crop" 
                alt="Power Suit" 
                className="w-full h-auto rounded-sm shadow-xl"
              />
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Women;
