import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";

const BlackFriday = () => {
  const [imageErrors, setImageErrors] = useState<{[key: string]: boolean}>({});
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const handleImageError = (imageId: string) => {
    setImageErrors(prev => ({ ...prev, [imageId]: true }));
  };

  useEffect(() => {
    // Countdown target: sale end on 27 March 2026 at 23:59:59
    const targetDate = new Date("2026-03-27T23:59:59").getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const featuredProducts = [
    {
      id: 1,
      name: "Classic Wool Coat",
      brand: "Burberry",
      price: 450,
      originalPrice: 1200,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&h=800&fit=crop&crop=center",
      badge: "70% OFF",
    },
    {
      id: 2,
      name: "Designer Handbag",
      brand: "Gucci",
      price: 320,
      originalPrice: 800,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=800&fit=crop&crop=center",
      badge: "60% OFF",
    },
    {
      id: 3,
      name: "Leather Boots",
      brand: "Prada",
      price: 280,
      originalPrice: 700,
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop&crop=center",
      badge: "60% OFF",
    },
    {
      id: 4,
      name: "Silk Scarf",
      brand: "Hermès",
      price: 150,
      originalPrice: 400,
      image: "https://images.unsplash.com/photo-1601762603339-fd61e28b698a?w=800&h=800&fit=crop&crop=center",
      badge: "62% OFF",
    },
  ];

  const categories = [
    { name: "Women's Fashion", discount: "Up to 80% Off", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop&crop=center" },
    { name: "Men's Collection", discount: "Up to 75% Off", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=center" },
    { name: "Accessories", discount: "Up to 70% Off", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&crop=center" },
    { name: "Home & Lifestyle", discount: "Up to 65% Off", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&crop=center" },
  ];

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-900 via-red-800 to-red-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=800&fit=crop&crop=center')] bg-cover bg-center opacity-10" />
        <div className="relative container mx-auto px-4 py-20">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="text-lg px-4 py-2 bg-white/20 text-white border-white/30 backdrop-blur-sm">
                BLACK FRIDAY SALE
              </Badge>
              <h1 className="text-5xl md:text-7xl font-bold">
                UP TO <span className="text-yellow-400">80%</span> OFF
              </h1>
              <p className="text-xl md:text-2xl max-w-2xl mx-auto">
                Don't miss out on the biggest sale of the year! Limited time offers on luxury fashion.
              </p>
            </div>

            {/* Countdown Timer */}
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 max-w-md mx-auto">
              <p className="text-sm uppercase tracking-wider mb-4">Sale Ends In:</p>
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold">{timeLeft.days}</div>
                  <div className="text-xs uppercase">Days</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">{timeLeft.hours}</div>
                  <div className="text-xs uppercase">Hours</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">{timeLeft.minutes}</div>
                  <div className="text-xs uppercase">Mins</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">{timeLeft.seconds}</div>
                  <div className="text-xs uppercase">Secs</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/catalog">
                <Button size="lg" className="bg-white text-red-900 hover:bg-white/90 font-bold px-8 inline-block">
                  SHOP NOW
                </Button>
              </Link>
              <Link to="/catalog" className="inline-block">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-900 px-8 inline-block">
                  VIEW DEALS
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Deals */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Black Friday Deals</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our handpicked selection of luxury items at unbeatable prices. These exclusive deals won't last long!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group">
                <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 mb-3 aspect-square">
                  {product.badge && (
                    <Badge className="absolute top-3 left-3 z-10 bg-red-600 hover:bg-red-700 text-white font-bold">
                      {product.badge}
                    </Badge>
                  )}
                  {!imageErrors[product.id] ? (
                    <img
                      src={product.image}
                      alt={`${product.brand} ${product.name}`}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      style={{ objectPosition: [1,2,4].includes(product.id) ? "center top" : "center center" }}
                      loading="lazy"
                      onError={() => handleImageError(product.id)}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                      <div className="text-center text-gray-500">
                        <div className="w-16 h-16 mx-auto mb-2 bg-gray-300 rounded-full flex items-center justify-center">
                          <span className="text-2xl">🛍️</span>
                        </div>
                        <p className="text-sm font-medium">{product.brand}</p>
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground font-medium">{product.brand}</p>
                  <h3 className="font-semibold text-sm leading-tight">{product.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-red-600">£{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">£{product.originalPrice}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/catalog">
              <Button size="lg" variant="outline" className="px-8">
                View All Deals
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Shop by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore massive discounts across all our luxury categories. Find your perfect piece at the perfect price.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Card key={index} className="group cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-0">
                  <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-lg overflow-hidden relative">
                    {!imageErrors[`category-${index}`] ? (
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                        style={{ objectPosition: "center center" }}
                        loading="lazy"
                        onError={() => handleImageError(`category-${index}`)}
                      />
                    ) : category.fallbackImage && !imageErrors[`category-fallback-${index}`] ? (
                      <img
                        src={category.fallbackImage}
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                        onError={() => handleImageError(`category-fallback-${index}`)}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                        <div className="text-center text-gray-500">
                          <div className="w-16 h-16 mx-auto mb-2 bg-gray-300 rounded-full flex items-center justify-center">
                            <span className="text-2xl">📸</span>
                          </div>
                          <p className="text-sm font-medium">{category.name}</p>
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                      <p className="text-white font-semibold text-sm">{category.discount}</p>
                    </div>
                  </div>
                  <div className="p-4 text-center bg-white">
                    <h3 className="font-bold text-lg mb-1">{category.name}</h3>
                    <p className="text-red-600 font-medium text-sm">{category.discount}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-red-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Don't Miss Out on These Exclusive Deals!
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have already taken advantage of our Black Friday offers.
          </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/catalog">
                <Button size="lg" className="bg-white text-red-800 hover:bg-white/90 font-bold px-8 inline-block">
                  START SHOPPING
                </Button>
              </Link>
              <Link to="/catalog" className="inline-block">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-800 px-8 inline-block">
                  LEARN MORE
                </Button>
              </Link>
            </div>
          <p className="text-sm mt-6 max-w-3xl mx-auto opacity-90">
            *Terms and conditions apply. Offers valid while stocks last. Black Friday sale ends November 29, 2024, at 11:59 PM GMT.
            Minimum spend requirements may apply for certain discounts. See website for full details.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlackFriday;