import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
}

const ProductCard = ({
  id,
  name,
  brand,
  price,
  originalPrice,
  image,
  badge,
}: ProductCardProps) => {
  return (
    <Link to={`/product/${id}`} className="group">
      <div className="relative bg-secondary rounded-sm overflow-hidden mb-3 aspect-square">
        <img
          src={image}
          alt={`${brand} ${name}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {badge && (
          <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 text-xs font-bold">
            {badge}
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 bg-background/80 hover:bg-background"
          onClick={(e) => {
            e.preventDefault();
            // Handle wishlist
          }}
        >
          <Heart className="h-4 w-4" />
        </Button>
      </div>
      <div className="space-y-1">
        <p className="text-xs font-bold uppercase tracking-wide">{brand}</p>
        <p className="text-sm text-muted-foreground line-clamp-1">{name}</p>
        <div className="flex items-center gap-2">
          <span className="font-bold">£{price.toFixed(2)}</span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              £{originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
