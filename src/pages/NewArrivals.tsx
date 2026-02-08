import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NewArrivals = () => {
  const newItems = [
    {
      title: "Oversized Wool Coat",
      image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&fit=crop",
      desc: "Warmth meets high fashion."
    },
    {
      title: "Streetwear Bomber",
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&fit=crop", // Updated Item 2
      desc: "Urban essential for the season."
    },
    {
      title: "Italian Leather Bag",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&fit=crop",
      desc: "Crafted for luxury utility."
    },
    {
      title: "Minimalist Sneakers",
      image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&fit=crop",
      desc: "Clean lines, maximum comfort."
    },
    {
      title: "Evening Silk Dress",
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&fit=crop",
      desc: "Make an entrance tonight."
    },
    {
      title: "Tailored Linen Blazer",
      image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&fit=crop", // Updated Item 6 - RELOADED
      desc: "Sharp looks for smart days."
    },
    {
      title: "Chronograph Watch",
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&fit=crop",
      desc: "Timeless elegance on your wrist."
    },
    {
      title: "Autumn Knitwear Set",
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&fit=crop", // Updated Item 8
      desc: "Cozy layers for crisp air."
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <section className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">New Arrivals</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover the newest pieces from top designers — refreshed every week.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {newItems.map((item, i) => (
            <div key={i} className="bg-card rounded-lg overflow-hidden shadow hover:shadow-lg transition">
              <div className="aspect-[3/4] bg-gray-100">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{item.desc}</p>
                <Link to="/catalog"><Button className="w-full">Shop Now</Button></Link>
              </div>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default NewArrivals;
