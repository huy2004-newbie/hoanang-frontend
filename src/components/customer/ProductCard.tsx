import { ShoppingCart, Star } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Product } from '../../lib/mockData';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetail: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onViewDetail }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  return (
    <div className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer">
      <div className="relative overflow-hidden" onClick={() => onViewDetail(product)}>
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.discount && (
          <Badge className="absolute top-3 right-3 bg-destructive text-white">
            {product.discount}% GIẢM
          </Badge>
        )}
        {product.stock < 20 && (
          <Badge className="absolute top-3 left-3 bg-amber-500 text-white">
            Sắp hết hàng
          </Badge>
        )}
      </div>

      <div className="p-4">
        <h3
          className="mb-2 line-clamp-2 min-h-[3rem] cursor-pointer hover:text-primary"
          onClick={() => onViewDetail(product)}
        >
          {product.name}
        </h3>

        <div className="flex items-center gap-1 mb-2">
          <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
          <span className="text-sm">{product.rating}</span>
          <span className="text-sm text-muted-foreground">({product.reviews})</span>
        </div>

        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-primary">{formatPrice(product.price)}</span>
          {product.oldPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </div>

        <Button
          onClick={() => onAddToCart(product)}
          className="w-full bg-primary hover:bg-primary/90 rounded-full gap-2"
        >
          <ShoppingCart className="w-4 h-4" />
          Đặt hàng
        </Button>

        <p className="text-xs text-center text-muted-foreground mt-2">
          Miễn phí giao nội thành HCM & Hà Nội
        </p>
      </div>
    </div>
  );
}
