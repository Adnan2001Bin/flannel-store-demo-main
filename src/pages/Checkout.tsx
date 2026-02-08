import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle2, Truck, CreditCard, Smartphone, ShieldCheck, Lock, Loader2, ArrowLeft } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const Checkout = () => {
    const { toast } = useToast();
    const [step, setStep] = useState(2); // Start at step 2 (Details & Payment)
    const [paymentMethod, setPaymentMethod] = useState("card");
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderDetails, setOrderDetails] = useState({
        orderId: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    });

    const total = 379.00;
    const shipping = 5.99;
    const grandTotal = total + shipping;

    const handlePlaceOrder = () => {
        setIsProcessing(true);
        
        // Simulate API call
        setTimeout(() => {
            setIsProcessing(false);
            setStep(3); // Move to confirmation step
            toast({
                title: "Order Placed Successfully!",
                description: "Your order has been confirmed.",
            });
            window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top for confirmation view
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <Header />

            <main className="container mx-auto px-4 py-8 lg:py-12">
                {/* Step Indicator */}
                <div className="flex items-center justify-center mb-10">
                    <div className="flex items-center gap-4 text-sm font-medium">
                        <span className={`flex items-center gap-2 ${step >= 1 ? "text-black" : "text-gray-400"}`}>
                            <span className={`flex items-center justify-center w-6 h-6 rounded-full border ${step >= 1 ? "bg-black text-white border-black" : "border-gray-300 bg-transparent text-gray-500"}`}>
                                {step > 1 ? <CheckCircle2 className="h-4 w-4" /> : "1"}
                            </span>
                            My Bag
                        </span>
                        <div className={`w-12 h-[1px] ${step >= 2 ? "bg-black" : "bg-gray-300"}`}></div>
                        <span className={`flex items-center gap-2 ${step >= 2 ? "text-black" : "text-gray-400"}`}>
                            <span className={`flex items-center justify-center w-6 h-6 rounded-full border ${step >= 2 ? "bg-black text-white border-black" : "border-gray-300 bg-transparent text-gray-500"}`}>
                                {step > 2 ? <CheckCircle2 className="h-4 w-4" /> : "2"}
                            </span>
                            Details & Payment
                        </span>
                        <div className={`w-12 h-[1px] ${step >= 3 ? "bg-black" : "bg-gray-300"}`}></div>
                         <span className={`flex items-center gap-2 ${step >= 3 ? "text-black" : "text-gray-400"}`}>
                            <span className={`flex items-center justify-center w-6 h-6 rounded-full border ${step >= 3 ? "bg-black text-white border-black" : "border-gray-300 bg-transparent text-gray-500"}`}>3</span>
                            Confirmation
                        </span>
                    </div>
                </div>

                {step === 2 && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {/* Left Column: Forms */}
                        <div className="lg:col-span-2 space-y-8">
                            
                            {/* Shipping Section */}
                            <Card className="border-none shadow-md overflow-hidden">
                                <CardHeader className="bg-white border-b px-6 py-4">
                                    <CardTitle className="flex items-center gap-3 text-xl">
                                        <Truck className="h-5 w-5" /> Shipping Address
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-6 bg-white space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="firstName">First Name</Label>
                                            <Input id="firstName" placeholder="John" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="lastName">Last Name</Label>
                                            <Input id="lastName" placeholder="Doe" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="address">Address Line 1</Label>
                                        <Input id="address" placeholder="123 Fashion St" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="city">City / Town</Label>
                                        <Input id="city" placeholder="London" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                         <div className="space-y-2">
                                            <Label htmlFor="postcode">Postcode</Label>
                                            <Input id="postcode" placeholder="SW1A 1AA" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="phone">Phone Number</Label>
                                            <Input id="phone" placeholder="+44 7700 900000" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Payment Section */}
                            <Card className="border-none shadow-md overflow-hidden">
                                <CardHeader className="bg-white border-b px-6 py-4">
                                    <CardTitle className="flex items-center gap-3 text-xl">
                                        <CreditCard className="h-5 w-5" /> Payment Method
                                    </CardTitle>
                                    <CardDescription>All transactions are secure and encrypted.</CardDescription>
                                </CardHeader>
                                <CardContent className="p-6 bg-white">
                                    <RadioGroup defaultValue="card" className="space-y-4" onValueChange={setPaymentMethod}>
                                        
                                        {/* Credit Card */}
                                        <div className={`flex items-center space-x-2 border p-4 rounded-lg transition-all ${paymentMethod === 'card' ? 'border-black ring-1 ring-black bg-gray-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                                            <RadioGroupItem value="card" id="card" />
                                            <Label htmlFor="card" className="flex-1 flex items-center justify-between cursor-pointer">
                                                <span className="font-semibold flex items-center gap-2">Credit / Debit Card</span>
                                                <div className="flex gap-2">
                                                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-6" />
                                                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
                                                </div>
                                            </Label>
                                        </div>

                                        {/* PayPal */}
                                        <div className={`flex items-center space-x-2 border p-4 rounded-lg transition-all ${paymentMethod === 'paypal' ? 'border-black ring-1 ring-black bg-gray-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                                            <RadioGroupItem value="paypal" id="paypal" />
                                            <Label htmlFor="paypal" className="flex-1 flex items-center justify-between cursor-pointer">
                                                <span className="font-semibold">PayPal</span>
                                                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-6" />
                                            </Label>
                                        </div>

                                        {/* Mobile Banking Section */}
                                        <div className="py-4">
                                            <div className="flex items-center gap-2 mb-3">
                                                <Smartphone className="h-4 w-4" />
                                                <span className="text-sm font-semibold uppercase tracking-wider text-gray-500">Mobile Banking</span>
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                            {/* bKash */}
                                            <label className={`cursor-pointer border rounded-lg p-2.5 flex flex-col items-center justify-center gap-2 transition-all group hover:shadow-md ${paymentMethod === 'bkash' ? 'border-[#e2136e] bg-pink-50 ring-1 ring-[#e2136e]' : 'border-gray-200 bg-white hover:border-pink-200'}`}>
                                                <RadioGroupItem value="bkash" id="bkash" className="sr-only" />
                                                <div className="h-12 w-full flex items-center justify-center">
                                                    <img src="https://github.com/sh4hids/bangladesh-payment-gateway-logos/blob/master/bkash/bkash-logo.png?raw=true" alt="bKash" className="h-10 object-contain hover:scale-105 transition-transform" />
                                                </div>
                                                <span className={`text-xs font-bold uppercase tracking-wider ${paymentMethod === 'bkash' ? 'text-[#e2136e]' : 'text-gray-500'}`}>bKash</span>
                                            </label>

                                            {/* Nagad */}
                                            <label className={`cursor-pointer border rounded-lg p-2.5 flex flex-col items-center justify-center gap-2 transition-all group hover:shadow-md ${paymentMethod === 'nagad' ? 'border-[#f3901d] bg-orange-50 ring-1 ring-[#f3901d]' : 'border-gray-200 bg-white hover:border-orange-200'}`}>
                                                <RadioGroupItem value="nagad" id="nagad" className="sr-only" />
                                                <div className="h-12 w-full flex items-center justify-center">
                                                    <img src="https://github.com/sh4hids/bangladesh-payment-gateway-logos/blob/master/nagad/nagad-logo.png?raw=true" alt="Nagad" className="h-12 object-contain hover:scale-105 transition-transform" />
                                                </div>
                                                <span className={`text-xs font-bold uppercase tracking-wider ${paymentMethod === 'nagad' ? 'text-[#f3901d]' : 'text-gray-500'}`}>Nagad</span>
                                            </label>

                                             {/* Rocket */}
                                             <label className={`cursor-pointer border rounded-lg p-2.5 flex flex-col items-center justify-center gap-2 transition-all group hover:shadow-md ${paymentMethod === 'rocket' ? 'border-[#8c3494] bg-purple-50 ring-1 ring-[#8c3494]' : 'border-gray-200 bg-white hover:border-purple-200'}`}>
                                                <RadioGroupItem value="rocket" id="rocket" className="sr-only" />
                                                <div className="h-12 w-full flex items-center justify-center">
                                                   <img src="https://github.com/sh4hids/bangladesh-payment-gateway-logos/blob/master/rocket/rocket-logo.png?raw=true" alt="Rocket" className="h-12 object-contain hover:scale-105 transition-transform" />
                                                </div>
                                                <span className={`text-xs font-bold uppercase tracking-wider ${paymentMethod === 'rocket' ? 'text-[#8c3494]' : 'text-gray-500'}`}>Rocket</span>
                                            </label>
                                        </div>
                                    </div>
                                </RadioGroup>

                                {/* Payment Fields based on selection */}
                                {paymentMethod === 'card' && (
                                    <div className="mt-6 space-y-4 animate-in fade-in slide-in-from-top-2">
                                        <div className="space-y-2">
                                            <Label>Card Number</Label>
                                            <div className="relative">
                                                <CreditCard className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                                <Input className="pl-10" placeholder="0000 0000 0000 0000" />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                             <div className="space-y-2">
                                                <Label>Expiry Date</Label>
                                                <Input placeholder="MM/YY" />
                                            </div>
                                             <div className="space-y-2">
                                                <Label>CVC</Label>
                                                <div className="relative">
                                                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                                    <Input className="pl-10" placeholder="123" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {['bkash', 'nagad', 'rocket'].includes(paymentMethod) && (
                                    <div className="mt-6 animate-in fade-in slide-in-from-top-2">
                                        <div className={`p-6 rounded-xl border ${
                                            paymentMethod === 'bkash' ? 'bg-[#e2136e]/5 border-[#e2136e]/20' :
                                            paymentMethod === 'nagad' ? 'bg-[#f3901d]/5 border-[#f3901d]/20' :
                                            'bg-[#8c3494]/5 border-[#8c3494]/20'
                                        }`}>
                                            <div className="flex items-center gap-3 mb-6">
                                                <div className={`h-10 w-10 rounded-full flex items-center justify-center text-white shadow-md ${
                                                     paymentMethod === 'bkash' ? 'bg-[#e2136e]' :
                                                     paymentMethod === 'nagad' ? 'bg-[#f3901d]' :
                                                     'bg-[#8c3494]'
                                                }`}>
                                                    <Smartphone className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-gray-900">Complete Payment</h4>
                                                    <p className="text-xs text-gray-500">Enter your details below to verify.</p>
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <div className="space-y-2">
                                                    <Label className="text-xs uppercase font-bold text-gray-500 tracking-wider">Mobile Number</Label>
                                                    <div className="relative">
                                                        <Input 
                                                            placeholder="017XXXXXXXX" 
                                                            className="pl-10 bg-white border-gray-200 focus:border-black transition-colors h-11" 
                                                        />
                                                        <Smartphone className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                                                    </div>
                                                </div>

                                                <div className="space-y-2">
                                                    <Label className="text-xs uppercase font-bold text-gray-500 tracking-wider">Transaction ID</Label>
                                                    <div className="relative">
                                                         <Input 
                                                            placeholder="TRX ID (e.g. 9J2K3L4M)" 
                                                            className="pl-10 bg-white border-gray-200 focus:border-black transition-colors h-11" 
                                                        />
                                                        <ShieldCheck className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                                                    </div>
                                                </div>

                                                <div className="pt-2">
                                                    <div className="text-[10px] text-gray-500 bg-white/50 p-3 rounded border border-dashed border-gray-300">
                                                        Please send the exact amount to our merchant number <strong>01700000000</strong> using the "Make Payment" option in your {paymentMethod} app. Then enter the Transaction ID above.
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                </CardContent>
                            </Card>
                        </div>

                        {/* Right Column: Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-24 space-y-6">
                                <Card className="border-none shadow-xl bg-black text-white">
                                    <CardHeader className="border-white/10 border-b pb-4">
                                        <CardTitle>Order Summary</CardTitle>
                                    </CardHeader>
                                    <CardContent className="pt-6 space-y-4">
                                        <div className="flex gap-4">
                                            <div className="h-16 w-16 bg-white rounded-md p-1">
                                                <img
                                                     src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop"
                                                     alt="Product"
                                                     className="w-full h-full object-cover rounded-sm"
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="text-sm font-bold leading-tight">BALENCIAGA</h4>
                                                <p className="text-xs text-gray-400">Track Sneakers</p>
                                                <p className="text-xs text-gray-400">Size: 7 (41)</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-bold">£{total.toFixed(2)}</p>
                                            </div>
                                        </div>

                                        <Separator className="bg-white/10" />

                                        <div className="space-y-2 text-sm">
                                            <div className="flex justify-between text-gray-300">
                                                <span>Subtotal</span>
                                                <span>£{total.toFixed(2)}</span>
                                            </div>
                                            <div className="flex justify-between text-gray-300">
                                                <span>Shipping</span>
                                                <span>£{shipping.toFixed(2)}</span>
                                            </div>
                                        </div>

                                        <div className="flex justify-between items-end pt-4 border-t border-white/10">
                                            <div>
                                                <span className="text-sm text-gray-400">Total</span>
                                                <p className="text-2xl font-bold text-neon">£{grandTotal.toFixed(2)}</p>
                                            </div>
                                        </div>

                                        <Button 
                                            className="w-full bg-neon text-black hover:bg-neon/90 font-bold h-12 text-lg mt-4"
                                            onClick={handlePlaceOrder}
                                            disabled={isProcessing}
                                        >
                                            {isProcessing ? (
                                                <>
                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                    Processing...
                                                </>
                                            ) : (
                                                "Place Order"
                                            )}
                                        </Button>

                                        <div className="flex items-center justify-center gap-2 text-[10px] text-gray-500 mt-4">
                                            <Lock className="h-3 w-3" />
                                            Secure Checkout powered by Stripe
                                        </div>
                                    </CardContent>
                                </Card>

                                <div className="bg-white p-4 rounded-lg border shadow-sm flex items-start gap-3">
                                    <div className="p-2 bg-gray-100 rounded-full">
                                        <Truck className="h-5 w-5 text-gray-600" />
                                    </div>
                                    <div>
                                        <h5 className="font-bold text-sm">Free Returns</h5>
                                        <p className="text-xs text-gray-500">30-day return policy for a full refund.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 3: Confirmation View */}
                {step === 3 && (
                     <div className="max-w-2xl mx-auto animate-in fade-in zoom-in-95 duration-500">
                         <Card className="border-none shadow-2xl overflow-hidden">
                             <div className="bg-black text-white p-8 text-center relative overflow-hidden">
                                 <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                                 <div className="relative z-10 flex flex-col items-center">
                                     <div className="h-20 w-20 bg-neon rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(204,255,0,0.5)]">
                                         <CheckCircle2 className="h-10 w-10 text-black" />
                                     </div>
                                     <h2 className="text-3xl font-bold mb-2">Order Confirmed!</h2>
                                     <p className="text-gray-400">Thank you for your purchase.</p>
                                 </div>
                             </div>
                             
                             <CardContent className="p-8 bg-white">
                                 <div className="space-y-6">
                                     <div className="bg-gray-50 p-6 rounded-lg border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
                                         <div>
                                             <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Order Number</p>
                                             <p className="font-mono text-xl font-bold">{orderDetails.orderId}</p>
                                         </div>
                                         <div className="h-10 w-[1px] bg-gray-200 hidden md:block"></div>
                                         <div className="text-right">
                                             <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Date</p>
                                             <p className="font-medium">{orderDetails.date}</p>
                                         </div>
                                     </div>

                                     <div className="space-y-4">
                                         <h3 className="font-bold text-lg border-b pb-2">Order Details</h3>
                                         <div className="flex items-start gap-4 py-2">
                                             <img
                                                 src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop"
                                                 alt="Product"
                                                 className="h-16 w-16 object-cover rounded-md bg-gray-100"
                                             />
                                             <div>
                                                 <p className="font-bold">BALENCIAGA</p>
                                                 <p className="text-sm text-gray-600">Track Sneakers</p>
                                                 <p className="text-sm text-gray-500">Size: 7 (41)</p>
                                             </div>
                                             <div className="ml-auto">
                                                 <p className="font-medium">£{total.toFixed(2)}</p>
                                             </div>
                                         </div>
                                          <Separator />
                                         <div className="flex justify-between font-bold text-lg pt-2">
                                             <span>Total Paid</span>
                                             <span>£{grandTotal.toFixed(2)}</span>
                                         </div>
                                     </div>

                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                                         <Link to="/">
                                             <Button variant="outline" className="w-full h-12 border-black hover:bg-black hover:text-white transition-colors">
                                                 <ArrowLeft className="mr-2 h-4 w-4" /> Continue Shopping
                                             </Button>
                                         </Link>
                                         <Button className="w-full h-12 bg-black text-white hover:bg-gray-900">
                                             Track Order
                                         </Button>
                                     </div>
                                 </div>
                             </CardContent>
                         </Card>
                     </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default Checkout;
