import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Outlet = () => {
  const clearanceCategories = [
    { title: "Men's Sale", discount: "Up to 70% Off", image: "https://images.unsplash.com/photo-1542272617-08f08637533d?w=800&fit=crop" },
    { title: "Women's Sale", discount: "Final Reductions", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&fit=crop" },
    { title: "Kids' Sale", discount: "From £15", image: "https://images.unsplash.com/photo-1519238263496-65260f3e230e?w=800&fit=crop" },
    { title: "Footwear", discount: "Clearance", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&fit=crop" },
  ];

  const featuredDeals = [
    { name: "Designer Tote", was: "£850", now: "£425", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&fit=crop" },
    { name: "Wool Overcoat", was: "£299", now: "£119", image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=500&fit=crop" },
    { name: "Leather Boots", was: "£180", now: "£85", image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=500&fit=crop" },
    { name: "Chronograph Watch", was: "£450", now: "£225", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&fit=crop" },
  ];

  const locations = [
      {
          city: "London Flagship Outlet",
          address: "123 Oxford Street, London, W1D 1LL",
          hours: "Mon-Sat: 10:00 - 20:00, Sun: 12:00 - 18:00",
          phone: "+44 20 7946 0000",
          image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&fit=crop"
      },
      {
          city: "Manchester Warehouse",
          address: "45 Market Street, Manchester, M1 1WR",
          hours: "Mon-Sun: 10:00 - 18:00",
          phone: "+44 161 7946 0000",
          image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&fit=crop"
      }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      
      {/* High Impact Hero */}
      <div className="bg-red-600 text-white py-12 md:py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 text-center z-10 relative">
          <div className="inline-block border-2 border-white px-6 py-2 text-lg font-bold tracking-widest uppercase mb-6 animate-pulse">
            Last Chance to Buy
          </div>
          <h1 className="text-6xl md:text-9xl font-black mb-4 tracking-tighter">
            FINAL<br className="md:hidden" /> CLEARANCE
          </h1>
          <p className="text-xl md:text-2xl font-medium mb-8 max-w-2xl mx-auto">
            Further reductions added. Up to <span className="text-yellow-300 font-bold">70% OFF</span> designer brands.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <Link to="/catalog">
               <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 px-10 text-lg font-bold rounded-none">
                 Shop All Sale
               </Button>
            </Link>
            <Link to="/catalog">
               <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-10 text-lg rounded-none">
                 New Reductions
               </Button>
            </Link>
          </div>
        </div>
        {/* Abstract shapes/texture */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
      </div>

      <main className="container mx-auto px-4 py-16 flex-grow">
        
        {/* REARRANGED: Featured Deals Row Moved Up */}
        <section className="mb-20">
           <div className="flex justify-between items-end mb-8 border-b border-gray-200 pb-4">
              <div>
                 <h2 className="text-3xl font-bold text-slate-900">Trending Offers</h2>
                 <p className="text-muted-foreground">Selling fast — don't miss out.</p>
              </div>
              <Link to="/catalog" className="text-red-600 font-semibold hover:underline">View All &rarr;</Link>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredDeals.map((deal, i) => (
                <div key={i} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
                   <div className="relative aspect-[3/4] overflow-hidden">
                      <img 
                        src={deal.image} 
                        alt={deal.name} 
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-3 right-3 bg-red-600 hover:bg-red-700">Sale</Badge>
                   </div>
                   <div className="p-4">
                      <h3 className="font-semibold text-lg mb-1 group-hover:text-red-600 transition-colors">{deal.name}</h3>
                      <div className="flex items-baseline gap-2">
                        <span className="text-gray-400 line-through text-sm">{deal.was}</span>
                        <span className="text-red-600 font-bold text-xl">{deal.now}</span>
                      </div>
                      <Link to="/catalog">
                        <Button className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white">Add to Bag</Button>
                      </Link>
                   </div>
                </div>
              ))}
           </div>
        </section>

        {/* REARRANGED: Categories Grid moved down */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {clearanceCategories.map((cat, i) => (
            <Link to="/catalog" key={i} className="group relative h-80 overflow-hidden block rounded-md shadow-md">
              <img 
                src={cat.image} 
                alt={cat.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
              <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-4 text-center">
                 <h3 className="text-2xl font-bold mb-2 uppercase tracking-wider">{cat.title}</h3>
                 <span className="bg-red-600 px-3 py-1 text-sm font-bold uppercase">{cat.discount}</span>
              </div>
            </Link>
          ))}
        </section>

        {/* NEW CONTENT: Store Locations / Address */}
        <section className="mb-20">
            <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Visit Our Outlets</h2>
            <div className="grid md:grid-cols-2 gap-12">
                {locations.map((loc, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl shadow-lg flex flex-col md:flex-row gap-6 border border-gray-100 items-start">
                        <div className="w-full md:w-32 h-32 flex-shrink-0 bg-gray-200 rounded-xl overflow-hidden">
                            <img src={loc.image} alt={loc.city} className="w-full h-full object-cover" />
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-xl font-bold text-slate-900">{loc.city}</h3>
                            <p className="text-gray-600 flex items-start gap-2">
                                <span className="mt-1">📍</span> {loc.address}
                            </p>
                            <p className="text-gray-600 text-sm">🕒 {loc.hours}</p>
                            <p className="text-gray-600 text-sm">📞 {loc.phone}</p>
                            <Button variant="link" className="px-0 text-red-600 font-bold h-auto pt-2">
                                Get Directions &rarr;
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </section>

        {/* Newsletter Signup */}
        <div className="bg-slate-900 text-white p-8 md:p-16 text-center rounded-2xl">
           <h2 className="text-2xl md:text-4xl font-bold mb-4">Be the first to know</h2>
           <p className="mb-8 text-gray-400 max-w-lg mx-auto">Sign up for early access to sales, exclusive discount codes, and new arrival alerts.</p>
           <form className="max-w-md mx-auto flex gap-2">
               <input 
                 type="email" 
                 placeholder="Enter your email" 
                 className="flex-1 px-4 py-3 rounded-md text-black focus:outline-none focus:ring-2 focus:ring-red-500"
               />
               <Button type="submit" className="bg-red-600 hover:bg-red-700 text-white font-bold px-6">Sign Up</Button>
           </form>
        </div>

      </main>
      <Footer />
    </div>
  );
};

export default Outlet;

