import { useState } from "react";
import { Minus, Plus, Heart, Trash2, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Cart = () => {
  const [quantity, setQuantity] = useState(1);
  const [promoCode, setPromoCode] = useState("");

  const itemPrice = 379.0;
  const originalPrice = 545.0;
  const total = itemPrice * quantity;

  return (
    <div className="min-h-screen">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <h1 className="text-2xl font-bold">MY BAG</h1>
              <span className="bg-neon text-foreground px-3 py-1 rounded-full text-sm font-bold">
                ✓ 1 ITEM
              </span>
            </div>

            {/* Warning Banner */}
            <div className="bg-muted p-4 rounded-sm mb-6 flex items-start gap-3">
              <Clock className="h-5 w-5 flex-shrink-0 mt-0.5" />
              <p className="text-sm">
                <span className="font-bold">Hurry! Items in bag aren't reserved!</span> Don't miss out and checkout now!
              </p>
            </div>

            {/* Cart Item */}
            <div className="bg-card border border-border rounded-sm p-6 mb-6">
              <div className="flex gap-6">
                {/* Product Image */}
                <div className="w-32 h-32 bg-secondary flex-shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop"
                    alt="Product"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className="font-bold text-lg">BALENCIAGA</h3>
                    <p className="text-sm text-muted-foreground mb-2">Track Sneakers</p>
                    <p className="text-sm">Colour: Light Grey</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 bg-green-500 rounded-full" />
                        <span className="text-sm font-medium">LOW IN STOCK</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium mb-1 block">Size:</label>
                      <Select defaultValue="7">
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="7">7 (41)</SelectItem>
                          <SelectItem value="7.5">7.5 (41.5)</SelectItem>
                          <SelectItem value="8">8 (42)</SelectItem>
                          <SelectItem value="8.5">8.5 (42.5)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium mb-1 block">Price:</label>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-sale">£{itemPrice.toFixed(2)}</span>
                        <span className="text-sm text-muted-foreground line-through">
                          £{originalPrice.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 text-sm hover:underline">
                      <Heart className="h-4 w-4" />
                      Move To Wish List
                    </button>
                    <button className="flex items-center gap-2 text-sm hover:underline">
                      <Trash2 className="h-4 w-4" />
                      Remove
                    </button>
                  </div>
                </div>

                {/* Quantity & Total */}
                <div className="text-right space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Total:</p>
                    <p className="text-xl font-bold">£{total.toFixed(2)}</p>
                  </div>

                  <div className="flex items-center gap-2 border border-border rounded-sm">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="flex gap-2 flex-wrap">
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-8" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-8" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-8" />
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border rounded-sm p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6">ORDER SUMMARY</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span>1 item</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t border-border pt-3">
                  <span>TOTAL</span>
                  <span>£{total.toFixed(2)}</span>
                </div>
              </div>

              {/* Promo Code */}
              <div className="space-y-3 mb-6">
                <Input
                  type="text"
                  placeholder="Enter promo code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <Button variant="outline" className="w-full font-bold">
                  Apply
                </Button>
              </div>

              <Link to="/checkout">
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold h-12 mb-4">
                  Continue To Checkout
                </Button>
              </Link>

              {/* Frasers Plus Banner */}
              <div className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white p-4 rounded-sm mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-lg">FRASERSPLUS</span>
                </div>
                <p className="text-sm mb-3">
                  Get your Black Friday voucher early & earn more
                </p>
                <p className="text-xs mb-3">Representative APR: 29.9% (variable)</p>
                <p className="text-xs mb-3">
                  Credit subject to status. Terms apply. Missed payments may affect your credit score.
                </p>
                <Button className="w-full bg-neon text-foreground hover:bg-neon-dark font-bold">
                  Read More
                </Button>
              </div>

              {/* Style & Collect Banner */}
              <div className="bg-neon text-foreground p-4 rounded-sm text-center">
                <p className="text-sm font-medium">
                  You are eligible for Style and Collect, our complimentary in-store styling service. Available at selected stores
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
