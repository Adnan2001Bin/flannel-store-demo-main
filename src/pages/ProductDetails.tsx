import { useState } from "react";
import { ChevronRight, Heart, ChevronDown } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ProductDetails = () => {
  const [selectedSize, setSelectedSize] = useState("");

  const images = [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=600&fit=crop",
  ];

  const similarProducts = Array.from({ length: 4 }, (_, i) => ({
    id: i + 1,
    name: "Track Sneakers",
    brand: "BALENCIAGA",
    price: 379,
    originalPrice: 545,
    image: `https://images.unsplash.com/photo-${1542291026 + i * 100}?w=400&h=400&fit=crop`,
  }));

  return (
    <div className="min-h-screen">
      <Header />

      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4 flex items-center gap-2 text-sm">
        <a href="/" className="hover:underline">HOME</a>
        <ChevronRight className="h-4 w-4" />
        <a href="/catalog" className="hover:underline">MEN</a>
        <ChevronRight className="h-4 w-4" />
        <a href="/catalog" className="hover:underline">SHOES</a>
        <ChevronRight className="h-4 w-4" />
        <a href="/catalog" className="hover:underline">TRAINERS</a>
        <ChevronRight className="h-4 w-4" />
        <span className="font-medium">BALENCIAGA TRACK SNEAKERS</span>
      </div>

      {/* Product Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Image Gallery */}
          <div className="grid grid-cols-2 gap-4">
            {images.map((image, index) => (
              <div key={index} className="aspect-square bg-secondary overflow-hidden">
                <img
                  src={image}
                  alt={`Product view ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">BALENCIAGA</h1>
              <h2 className="text-xl mb-4">Track Sneakers</h2>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl font-bold text-sale">£379</span>
                <span className="text-lg text-muted-foreground line-through">£545</span>
              </div>

              <div className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white p-4 rounded-sm mb-6 flex items-center gap-3">
                <div className="bg-white text-purple-900 p-2 rounded-full">
                  <div className="w-6 h-6 flex items-center justify-center font-bold">+</div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold">£0 today, then 3 instalments of £126.33. Interest free when you choose a 3 month plan.</p>
                  <button className="text-sm underline">Read More</button>
                </div>
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="font-bold">Colour: Light Grey</label>
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="font-bold">Size</label>
                <button className="text-sm underline">Size guide</button>
              </div>
              <Select value={selectedSize} onValueChange={setSelectedSize}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="6">6.5 (40.5)</SelectItem>
                  <SelectItem value="7">7 (41)</SelectItem>
                  <SelectItem value="7.5">7.5 (41.5)</SelectItem>
                  <SelectItem value="8">8 (42)</SelectItem>
                  <SelectItem value="8.5">8.5 (42.5)</SelectItem>
                  <SelectItem value="9">9 (43)</SelectItem>
                  <SelectItem value="9.5">9.5 (43.5)</SelectItem>
                  <SelectItem value="10">10 (44)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Stock Status */}
            <div className="bg-secondary p-3 rounded-sm">
              <p className="text-sm">
                <span className="font-bold">HURRY</span> - Selling fast
              </p>
            </div>

            {/* Add to Bag */}
            <div className="space-y-3">
              <Button
                className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/80 font-bold h-12"
                disabled={!selectedSize}
              >
                Select A Size
              </Button>
              <Button variant="ghost" size="icon" className="w-full h-12 border border-border">
                <Heart className="h-5 w-5" />
              </Button>
            </div>

            {/* Product Details */}
            <Accordion type="single" collapsible defaultValue="description">
              <AccordionItem value="description">
                <AccordionTrigger className="font-bold">Product Description</AccordionTrigger>
                <AccordionContent className="space-y-3 text-sm">
                  <p>
                    Refresh your kicks with Balenciaga's Track Sneakers. Breathable uppers keep you feet cool and dry throughout the day and the panelled design puts you in mind of sporty shoes. Perfect for everyday use, you can wear these to meet friends, go to a festival or attend a fashionable event.
                  </p>
                  <div className="space-y-1">
                    <p className="font-bold">Product Highlights:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>The house's instantly recognisable logo provide a signature touch.</li>
                      <li>Translucent outsoles offer an attention-grabbing twist on a classic silhouette</li>
                      <li>Composition: mesh and synthetic.</li>
                      <li>Care: Refer to product label.</li>
                    </ul>
                  </div>
                  <p className="text-muted-foreground">Product code: 115649</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="specifications">
                <AccordionTrigger className="font-bold">Product Specifications</AccordionTrigger>
                <AccordionContent className="space-y-2 text-sm">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="font-medium">Brand:</div>
                    <div>Balenciaga</div>
                    <div className="font-medium">Style:</div>
                    <div>Track Sneakers</div>
                    <div className="font-medium">Material:</div>
                    <div>Mesh & Synthetic</div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="delivery">
                <AccordionTrigger className="font-bold">Delivery</AccordionTrigger>
                <AccordionContent className="text-sm">
                  <p>Standard UK delivery: 3-5 working days</p>
                  <p>Express delivery: 1-2 working days</p>
                  <p>Free delivery on orders over £100</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="returns">
                <AccordionTrigger className="font-bold">Returns</AccordionTrigger>
                <AccordionContent className="text-sm">
                  <p>Free returns within 28 days of purchase</p>
                  <p>Items must be in original condition with tags attached</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* Similar Items */}
        <section className="bg-primary text-primary-foreground py-12 -mx-4 px-4">
          <div className="container mx-auto">
            <h2 className="text-2xl font-bold mb-8">SIMILAR ITEMS</h2>
            <div className="flex gap-4 mb-6">
              <button className="px-4 py-1 bg-background text-foreground font-medium underline">
                Balenciaga
              </button>
              <button className="px-4 py-1 hover:underline">Men</button>
              <button className="px-4 py-1 hover:underline">Shoes</button>
              <button className="px-4 py-1 hover:underline">Trainers</button>
              <button className="px-4 py-1 hover:underline">Men</button>
              <button className="px-4 py-1 hover:underline">Shoes</button>
              <button className="px-4 py-1 hover:underline">Balenciaga</button>
              <button className="px-4 py-1 hover:underline">Men</button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {similarProducts.map((product) => (
                <div key={product.id} className="bg-background text-foreground rounded-sm">
                  <ProductCard {...product} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetails;
