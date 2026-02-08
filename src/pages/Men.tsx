import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Men = () => {
  const categories = [
    {
      title: "Coats & Jackets",
      image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&fit=crop",
      subtitle: "Winter essentials"
    },
    {
      title: "Smart Tailoring",
      image: "https://images.unsplash.com/photo-1594938298603-c8148c472f81?w=800&fit=crop",
      subtitle: "Suits & Blazers"
    },
    {
      title: "Casual Wear",
      image: "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=800&fit=crop",
      subtitle: "Off-duty style"
    },
    {
      title: "Footwear",
      image: "https://images.unsplash.com/photo-1527090526205-beaac8dc3c62?w=800&fit=crop",
      subtitle: "Trainers to Loafers"
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <div className="relative h-[65vh] w-full bg-slate-900 flex items-center justify-start overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=1600&fit=crop" 
          alt="Men Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="relative z-10 px-4 md:px-12 max-w-2xl text-white">
          <span className="inline-block px-3 py-1 bg-white text-slate-900 text-xs font-bold tracking-wider mb-4 uppercase">
            New Season
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
            Refined<br/>Modernity
          </h1>
          <p className="text-xl text-gray-200 mb-8 font-light border-l-4 border-white pl-4">
            Discover the latest menswear collections. From sharp tailoring to contemporary streetwear.
          </p>
          <div className="flex gap-4">
            <Link to="/catalog">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-gray-100 rounded-none px-8 font-semibold">
                Shop Collection
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-16 flex-grow">
        <section className="mb-20">
          <div className="flex justify-between items-center mb-8">
             <h2 className="text-3xl font-bold">Shop by Category</h2>
             <Link to="/catalog" className="text-sm font-semibold underline hover:text-gray-600">View All</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             {categories.map((cat, i) => (
                <Link to="/catalog" key={i} className="group relative h-[400px] overflow-hidden">
                   <img 
                      src={cat.image} 
                      alt={cat.title} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90" />
                   <div className="absolute bottom-6 left-6 text-white">
                      <h3 className="text-2xl font-bold mb-1">{cat.title}</h3>
                      <p className="text-gray-300 group-hover:text-white transition-colors">{cat.subtitle}</p>
                   </div>
                </Link>
             ))}
          </div>
        </section>

        {/* Highlight Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-gray-50 rounded-xl overflow-hidden">
           <div className="aspect-auto md:h-[500px]">
             <img 
               src="https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=800&fit=crop" 
               alt="Streetwear" 
               className="w-full h-full object-cover"
             />
           </div>
           <div className="p-8 md:pr-12">
              <h3 className="text-4xl font-bold mb-6">The Street Edit</h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Explore the latest drops from Off-White, Palm Angels, and Stone Island. 
                Bold graphics, oversized fits, and statement accessories defining this season's look.
              </p>
              <Link to="/catalog">
                 <Button variant="outline" size="lg" className="border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white">
                   Explore Streetwear
                 </Button>
              </Link>
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Men;
