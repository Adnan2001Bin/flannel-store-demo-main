import { Instagram, Facebook, Youtube, Music } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const sections = [
    {
      title: "STORES & EVENTS",
      links: [
        "Store Finder",
        "Events & Services",
        "Restaurants",
        "Personal Shopping",
        "Style News",
        "Launches",
        "Barrys Bootcamp",
      ],
    },
    {
      title: "CUSTOMER SERVICES",
      links: [
        "FAQs",
        "Delivery",
        "Returns",
        "FLANNELS Rental",
        "FRASERS PLUS",
        "Cookie Preferences",
      ],
    },
    {
      title: "SHOPPING ONLINE",
      links: [
        "My Account",
        "Wishlist",
        "Track Order",
        "Size Guide",
        "Style and Collect",
      ],
    },
    {
      title: "ABOUT US",
      links: [
        "About FLANNELS",
        "Careers",
        "Promotion Terms",
        "Terms and Conditions",
        "Sitemap",
      ],
    },
  ];

  return (
    <footer className="bg-header text-header-foreground mt-16">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {sections.map((section, index) => (
            <div key={index}>
              <h3 className="font-bold text-sm mb-4 border-b border-white/20 pb-2">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-sm text-white/80 hover:text-neon transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-white/20 pt-8 mb-8">
          <h3 className="text-center font-bold mb-4">STAY IN THE KNOW</h3>
          <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-3">
            <Input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 bg-white/10 border-white/20 text-header-foreground placeholder:text-white/60"
            />
            <Button className="bg-neon text-foreground hover:bg-neon-dark font-bold">
              MEN
            </Button>
            <Button className="bg-neon text-foreground hover:bg-neon-dark font-bold">
              WOMEN
            </Button>
          </div>
          <p className="text-center text-xs text-white/60 mt-3">
            *By submitting your email address, you agree to receive marketing emails from FLANNELS. Click here to read our privacy policy & terms and conditions
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-2xl font-bold">FLANNELS</div>
            
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-neon rounded-full flex items-center justify-center hover:bg-neon-dark transition-colors">
                <Instagram className="h-5 w-5 text-foreground" />
              </a>
              <a href="#" className="w-10 h-10 bg-neon rounded-full flex items-center justify-center hover:bg-neon-dark transition-colors">
                <Facebook className="h-5 w-5 text-foreground" />
              </a>
              <a href="#" className="w-10 h-10 bg-neon rounded-full flex items-center justify-center hover:bg-neon-dark transition-colors">
                <Music className="h-5 w-5 text-foreground" />
              </a>
              <a href="#" className="w-10 h-10 bg-neon rounded-full flex items-center justify-center hover:bg-neon-dark transition-colors">
                <Youtube className="h-5 w-5 text-foreground" />
              </a>
            </div>

            <p className="text-xs text-white/60">© 2025 The Flannels Group Ltd</p>
          </div>
        </div>

        {/* Legal Text */}
        <div className="mt-8 text-xs text-white/50 leading-relaxed">
          <p>
            The Flannels Group Ltd (FRN: 977737), trading as 'Flannels' is an appointed representative of Frasers Group Credit Broking Limited (FRN: 947951) who are authorised and regulated by the Financial Conduct Authority and is entered on the Financial Services Register (registration number 947951). Credit is provided by Frasers Group Financial Services Limited (FRN: 311508) and is subject to your financial circumstances. Missed payments may affect your credit score. * Exclusive access to discounts on selected products for Frasers Plus customers before everyone else. For regulated payment services, Frasers Group Financial Services Limited is a payment agent of Transact Payments Limited, a company authorised and regulated by the Gibraltar Financial Services Commission as an electronic money institution.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
