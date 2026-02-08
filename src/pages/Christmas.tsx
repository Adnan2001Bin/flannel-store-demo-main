import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Christmas = () => {
  const categories = [
    {
      title: "Gifts for Her",
      image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a?w=800&fit=crop", // Woman holding gift box
      description: "Elegant pieces she'll cherish forever."
    },
    {
      title: "Gifts for Him",
      image: "https://images.unsplash.com/photo-1549062572-544a64fb0c56?w=800&fit=crop", // Man holding gift box
      description: "Sophisticated styles and accessories for him."
    },
    {
      title: "Little Luxuries",
      image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=800&h=1000&fit=crop",
      description: "Perfect stocking fillers and small treats."
    },
    {
      title: "Festive Decor",
      image: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800&h=1000&fit=crop",
      description: "Set the scene with our exclusive decorations."
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full bg-slate-900 flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=1600&fit=crop" 
          alt="Christmas Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative z-10 text-center text-white px-4">
          <span className="inline-block px-3 py-1 bg-red-600 text-white text-xs font-bold tracking-wider rounded-sm mb-4">
            THE FESTIVE EDIT
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Magical Moments
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-2xl mx-auto mb-8 font-light">
            Discover the ultimate gift guide for everyone on your list.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/catalog">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-gray-100">
                Shop The Guide
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-16 flex-grow">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-3">Shop By Category</h2>
          <div className="h-1 w-20 bg-red-600 mx-auto rounded-full"/>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <Card key={i} className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300">
              <CardContent className="p-0 relative">
                <div className="aspect-[4/5] overflow-hidden">
                  <img 
                    src={cat.image} 
                    alt={cat.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-bold mb-2">{cat.title}</h3>
                    <p className="text-sm text-gray-200 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      {cat.description}
                    </p>
                    <Link to="/catalog">
                       <Button variant="secondary" size="sm" className="w-full bg-white/90 hover:bg-white text-black font-medium">
                         Explore
                       </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Gift Card / Special Promo Section */}
        <section className="mt-20 bg-slate-50 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
           <div className="flex-1 space-y-4">
             <h3 className="text-3xl font-bold">Unsure what to give?</h3>
             <p className="text-muted-foreground text-lg">
               Give the gift of choice with our premium digital gift cards. Delivered instantly to their inbox.
             </p>
             <Link to="/catalog">
               <Button className="mt-2">Buy Gift Cards</Button>
             </Link>
           </div>
           <div className="flex-1 relative aspect-video md:aspect-[3/2] w-full">
             <img 
               src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=800&fit=crop" 
               alt="Gift wrapping" 
               className="rounded-xl object-cover w-full h-full shadow-lg"
             />
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Christmas;
