import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Flannels = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <div className="bg-black text-white py-24 md:py-32 text-center relative overflow-hidden">
        <div className="relative z-10 container mx-auto px-4">
           <span className="text-xs font-bold tracking-[0.3em] text-gray-400 uppercase mb-4 block">About Us</span>
           <h1 className="text-5xl md:text-8xl font-serif mb-8 tracking-tighter">FLANNELS</h1>
           <p className="max-w-2xl mx-auto text-xl text-gray-400 font-light">
             The leading destination for luxury fashion.
           </p>
        </div>
      </div>

      <main className="flex-grow container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <p className="text-gray-600 mb-4">
                    FLANNELS is one of the UK's leading luxury retailers, specializing in contemporary men's, women's and kids designer clothing, footwear and accessories.
                </p>
                <p className="text-gray-600">
                    We bring you the latest collections from the world's most coveted brands.
                </p>
            </div>
            <div className="h-[400px] rounded-lg overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80" 
                  alt="Flannels Aesthetic" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
            </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Flannels;
