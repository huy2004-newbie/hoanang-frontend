import { useState } from 'react';
import { Minus, Plus, ShoppingCart, Star, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Product } from '../../lib/mockData';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
  onBack: () => void;
}

export function ProductDetail({ product, onAddToCart, onBack }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product.image);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleQuantityChange = (delta: number) => {
    setQuantity(Math.max(1, Math.min(product.stock, quantity + delta)));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Button
        variant="ghost"
        onClick={onBack}
        className="mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Quay lại
      </Button>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Product Images */}
        <div>
          <div className="relative mb-4 rounded-xl overflow-hidden border">
            <ImageWithFallback
              src={selectedImage}
              alt={product.name}
              className="w-full h-96 object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[product.image, product.image, product.image, product.image].map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(img)}
                className={`rounded-lg overflow-hidden border-2 ${
                  selectedImage === img ? 'border-primary' : 'border-transparent'
                }`}
              >
                <ImageWithFallback
                  src={img}
                  alt={`${product.name} ${index + 1}`}
                  className="w-full h-20 object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="mb-2">{product.name}</h1>
          <p className="text-sm text-muted-foreground mb-4">SKU: {product.sku}</p>

          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span>{product.rating}</span>
            <span className="text-muted-foreground">({product.reviews} đánh giá)</span>
          </div>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl text-primary">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <>
                <span className="text-xl text-muted-foreground line-through">
                  {formatPrice(product.oldPrice)}
                </span>
                <span className="bg-destructive text-white px-3 py-1 rounded-full text-sm">
                  -{product.discount}%
                </span>
              </>
            )}
          </div>

          <div className="bg-accent/30 rounded-lg p-4 mb-6">
            <p className="text-sm">✓ Miễn phí giao hàng nội thành HCM & Hà Nội</p>
            <p className="text-sm">✓ Hoa tươi 100%, cam kết chất lượng</p>
            <p className="text-sm">✓ Giao hàng đúng giờ theo yêu cầu</p>
          </div>

          <div className="mb-6">
            <label className="block mb-2">Số lượng</label>
            <div className="flex items-center gap-3">
              <div className="flex items-center border rounded-full">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className="rounded-full"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="w-12 text-center">{quantity}</span>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= product.stock}
                  className="rounded-full"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <span className="text-sm text-muted-foreground">
                {product.stock} sản phẩm có sẵn
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() => onAddToCart(product, quantity)}
              variant="outline"
              className="flex-1 rounded-full border-primary text-primary hover:bg-accent"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Thêm vào giỏ hàng
            </Button>
            <Button
              onClick={() => onAddToCart(product, quantity)}
              className="flex-1 rounded-full bg-primary hover:bg-primary/90"
            >
              Mua ngay
            </Button>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <Tabs defaultValue="description" className="mb-12">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="description">Mô tả sản phẩm</TabsTrigger>
          <TabsTrigger value="reviews">Đánh giá ({product.reviews})</TabsTrigger>
          <TabsTrigger value="care">Hướng dẫn chăm sóc</TabsTrigger>
        </TabsList>

        <TabsContent value="description" className="mt-6">
          <div className="prose max-w-none">
            <p>{product.description}</p>
            <h4>Thông tin chi tiết:</h4>
            <ul>
              <li>Loại hoa: {product.category}</li>
              <li>Xuất xứ: Nhập khẩu Ecuador / Đà Lạt</li>
              <li>Độ tươi: 7-10 ngày</li>
              <li>Kích thước: Cao 40-50cm</li>
              <li>Bao bì: Giấy kraft cao cấp, ruy băng</li>
            </ul>
          </div>
        </TabsContent>

        <TabsContent value="reviews" className="mt-6">
          <div className="space-y-4">
            {[1, 2, 3].map((review) => (
              <div key={review} className="border-b pb-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span>Nguyễn Văn A</span>
                  <span className="text-sm text-muted-foreground">• 2 ngày trước</span>
                </div>
                <p className="text-sm">
                  Hoa rất đẹp và tươi, giao hàng đúng giờ. Shop phục vụ nhiệt tình!
                </p>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="care" className="mt-6">
          <div className="prose max-w-none">
            <h4>Cách bảo quản hoa tươi lâu:</h4>
            <ol>
              <li>Cắt chéo cuống hoa trước khi cắm</li>
              <li>Thay nước mỗi ngày</li>
              <li>Tránh ánh nắng trực tiếp</li>
              <li>Giữ ở nhiệt độ mát 18-22°C</li>
              <li>Loại bỏ lá héo, hoa tàn</li>
            </ol>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
