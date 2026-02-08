import { useState } from "react";
import { ChevronDown, ChevronRight, SlidersHorizontal } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

const Catalog = () => {
  const [sortBy, setSortBy] = useState("popular");
  const [showFilters, setShowFilters] = useState(true);

  // Mock product data
  const products = Array.from({ length: 24 }, (_, i) => {
    // Curated high-quality fashion images mapped to brand cycles
    // Cycle: 0=Balenciaga, 1=Off-White, 2=Stone Island, 3=Moncler
    const images = [
      // 0-3
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&fit=crop", // Balenciaga (Sneakers)
      "https://images.unsplash.com/photo-1503341338985-c0477be52513?w=600&fit=crop", // Off-White (Tee)
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&fit=crop", // Stone Island (Tech Jacket)
      "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&fit=crop", // Moncler (Puffer)

      // 4-7
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&fit=crop", // Balenciaga (Hoodie)
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&fit=crop", // Off-White (Sneakers)
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&fit=crop", // Stone Island (Sweater)
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&fit=crop", // Moncler (Vest) - FIXED (White Sneakers/Shoe vibe for clean look)

      // 8-11
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&fit=crop", // Balenciaga (Bag)
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&fit=crop", // Off-White (Hoodie)
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&fit=crop", // Stone Island (Cargo)
      "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=600&fit=crop", // Moncler (Beanie)

      // 12-15
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&fit=crop", // Balenciaga (Boots)
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&fit=crop", // Off-White (Fashion Street) - FIXED 14
      "https://images.unsplash.com/photo-1559551409-dadc959f76b8?w=600&fit=crop", // Stone Island (Jacket) - FIXED 15 RELOADED
      "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?w=600&fit=crop", // Moncler (Winter Jacket) - FIXED 16

      // 16-19
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&fit=crop", // Balenciaga (Sunglasses)
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=600&fit=crop", // Off-White (Jacket/Tee) - FIXED 18
      "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=600&fit=crop", // Stone Island (Polo)
      "https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=600&fit=crop", // Moncler (Winter Coat)

      // 20-23
      "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=600&fit=crop", // Balenciaga (Denim)
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&fit=crop", // Off-White (Cap)
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600&fit=crop", // Stone Island (Shorts)
      "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600&fit=crop", // Moncler (Scarf)
    ];

    const type = i % 4;
    let name = "Designer Item";
    
    if (type === 0) { // Balenciaga
        name = "Track Sneakers";
        if (i === 4) name = "Oversized Hoodie";
        if (i === 8) name = "Hourglass Handbag";
        if (i === 12) name = "Chunky Boots";
        if (i === 16) name = "Acetate Sunglasses";
        if (i === 20) name = "Distressed Denim";
    } else if (type === 1) { // Off-White
        name = "Logo T-Shirt";
        if (i === 5) name = "Low Vulcanized Sneakers";
        if (i === 9) name = "Graphic Hoodie";
        if (i === 13) name = "Industrial Belt Bag";
        if (i === 17) name = "Denim Jacket";
        if (i === 21) name = "Logo Cap";
    } else if (type === 2) { // Stone Island
        name = "Compass Patch Hoodie";
        if (i === 2) name = "Technical Shell Jacket";
        if (i === 6) name = "Wool Blend Sweater";
        if (i === 10) name = "Cargo Trousers";
        if (i === 14) name = "Overshirt";
        if (i === 18) name = "Cotton Polo";
        if (i === 22) name = "Swim Shorts";
    } else { // Moncler
        name = "Down Jacket";
        if (i === 3) name = "Maya Puffer Jacket";
        if (i === 7) name = "Quilted Vest";
        if (i === 11) name = "Logo Beanie";
        if (i === 15) name = "Ski Jacket";
        if (i === 19) name = "Long Down Coat";
        if (i === 23) name = "Wool Scarf";
    }

    return {
        id: i + 1,
        name: name,
        brand: i % 4 === 0 ? "BALENCIAGA" : i % 4 === 1 ? "OFF-WHITE" : i % 4 === 2 ? "STONE ISLAND" : "MONCLER",
        price: 89 + i * 10,
        originalPrice: i % 3 === 0 ? 149 + i * 10 : undefined,
        image: images[i] || images[0],
        badge: i % 5 === 0 ? "SALE" : undefined,
    };
  });

  return (
    <div className="min-h-screen">
      <Header />

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4 flex items-center gap-2 text-sm">
        <a href="/" className="hover:underline">HOME</a>
        <ChevronRight className="h-4 w-4" />
        <a href="#" className="hover:underline">WOMEN</a>
        <ChevronRight className="h-4 w-4" />
        <span className="font-medium">ACCESSORIES</span>
      </div>

      {/* Page Header */}
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-4">WOMEN'S DESIGNER SCARVES & GLOVES</h1>
        <p className="text-muted-foreground max-w-4xl mb-4">
          Embrace the new season with our selection of timeless and printed women's designer gloves and scarves perfect to elegantly finish your look. With the ability to transform an outfit whilst adding insulation in the colder months, find luxe women's designer scarves and gloves in a plethora of shades from neutral black and beiges to flamboyant pink and blue hues.
        </p>
        <button className="text-sm font-medium underline">Read More</button>
      </div>

      {/* Category Filters */}
      <div className="container mx-auto px-4 mb-8">
        <div className="flex gap-3 overflow-x-auto pb-2">
          {["BLACK SCARVES", "WHITE SCARVES", "BLUE SCARVES", "PINK SCARVES", "GREEN SCARVES", "RED SCARVES", "BROWN SCARVES", "CREAM SCARVES"].map(
            (category, index) => (
              <Button
                key={index}
                variant="outline"
                className="whitespace-nowrap font-medium"
              >
                {category}
              </Button>
            )
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 pb-16">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          {showFilters && (
            <aside className="w-64 flex-shrink-0">
              <div className="sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold">Filter & Sort</h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowFilters(false)}
                  >
                    Hide
                  </Button>
                </div>

                {/* Sort By */}
                <div className="mb-6 pb-6 border-b border-border">
                  <h3 className="font-bold mb-3 flex items-center justify-between cursor-pointer">
                    Sort By
                    <ChevronDown className="h-4 w-4" />
                  </h3>
                  <RadioGroup value={sortBy} onValueChange={setSortBy} className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="popular" id="popular" />
                      <Label htmlFor="popular" className="cursor-pointer">Most Popular</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="new" id="new" />
                      <Label htmlFor="new" className="cursor-pointer">New In</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="price-low" id="price-low" />
                      <Label htmlFor="price-low" className="cursor-pointer">Price (Low To High)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="price-high" id="price-high" />
                      <Label htmlFor="price-high" className="cursor-pointer">Price (High To Low)</Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Designers */}
                <div className="mb-6 pb-6 border-b border-border">
                  <h3 className="font-bold mb-3 flex items-center justify-between cursor-pointer">
                    Designers
                    <ChevronDown className="h-4 w-4" />
                  </h3>
                  <Input
                    type="search"
                    placeholder="Search by designer"
                    className="mb-3"
                  />
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {["Barbour", "Burberry", "Boss", "Emporio Armani", "Moncler"].map((designer, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Checkbox id={designer} />
                        <Label htmlFor={designer} className="cursor-pointer flex-1">
                          {designer}
                        </Label>
                        <span className="text-sm text-muted-foreground">({32 + index})</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Color */}
                <div className="mb-6 pb-6 border-b border-border">
                  <h3 className="font-bold mb-3 flex items-center justify-between cursor-pointer">
                    Color
                    <ChevronDown className="h-4 w-4" />
                  </h3>
                  <div className="space-y-2">
                    {["Black", "White", "Blue", "Pink", "Beige"].map((color, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Checkbox id={color} />
                        <Label htmlFor={color} className="cursor-pointer flex-1">{color}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Size */}
                <div className="mb-6">
                  <h3 className="font-bold mb-3 flex items-center justify-between cursor-pointer">
                    Size
                    <ChevronDown className="h-4 w-4" />
                  </h3>
                  <div className="space-y-2">
                    {["One Size", "S", "M", "L"].map((size, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Checkbox id={size} />
                        <Label htmlFor={size} className="cursor-pointer flex-1">{size}</Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          )}

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">303 products</p>
              {!showFilters && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(true)}
                >
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Show Filters
                </Button>
              )}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>

            {/* Load More */}
            <div className="mt-12 text-center">
              <Button variant="outline" size="lg" className="px-12">
                Load More Products
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Catalog;
