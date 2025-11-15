import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';
import { ProductCard } from './ProductCard';
import { Product } from '../../lib/mockData';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface HomePageProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
}

export function HomePage({ products, onAddToCart, onViewProduct }: HomePageProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    {
      title: 'Deal HOT Mỗi Ngày',
      subtitle: 'Giảm 30%, chỉ từ 300K',
      image: 'https://images.unsplash.com/photo-1672243691196-9b7f64cce1c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwcm9zZXMlMjBib3VxdWV0fGVufDF8fHx8MTc2MjU3NjQ1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Hoa Tươi Mỗi Ngày',
      subtitle: 'Miễn phí giao hàng nội thành',
      image: 'https://images.unsplash.com/photo-1589994160839-163cd867cfe8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dWxpcHMlMjBib3VxdWV0fGVufDF8fHx8MTc2MjY2ODcwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Lan Hồ Điệp Cao Cấp',
      subtitle: 'Sang trọng - Đẳng cấp',
      image: 'https://images.unsplash.com/photo-1624998113087-37073f21bce1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmNoaWQlMjBmbG93ZXJzfGVufDF8fHx8MTc2MjU3ODEzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const discountedProducts = products.filter(p => p.discount && p.discount > 0);
  const bestSellers = products.slice(0, 3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [banners.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-[500px] bg-gradient-to-r from-pink-50 to-purple-50 overflow-hidden">
        <div className="relative h-full">
          {banners.map((banner, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="container mx-auto px-4 h-full">
                <div className="grid md:grid-cols-2 gap-8 h-full items-center">
                  <div className="text-left z-10">
                    <h2 className="text-5xl mb-4 text-primary">{banner.title}</h2>
                    <p className="text-2xl mb-6 text-foreground">{banner.subtitle}</p>
                    <Button size="lg" className="bg-primary hover:bg-primary/90 rounded-full px-8">
                      Đặt Ngay
                    </Button>
                  </div>
                  <div className="hidden md:block">
                    <ImageWithFallback
                      src={banner.image}
                      alt={banner.title}
                      className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
        >
          <ChevronLeft className="w-6 h-6 text-primary" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
        >
          <ChevronRight className="w-6 h-6 text-primary" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-primary w-8' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Discount Products */}
        <section className="py-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-primary">🔥 Đang Giảm Giá</h2>
            <Button variant="ghost" className="text-primary">
              Xem tất cả →
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {discountedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onViewDetail={onViewProduct}
              />
            ))}
          </div>
        </section>

        {/* Best Sellers */}
        <section className="py-16 bg-gradient-to-r from-pink-50/50 to-purple-50/50 -mx-4 px-4 rounded-3xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-primary">⭐ Đặt Nhiều Nhất</h2>
            <Button variant="ghost" className="text-primary">
              Xem tất cả →
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onViewDetail={onViewProduct}
              />
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 rounded-xl bg-accent/30">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🚚</span>
              </div>
              <h3 className="mb-2">Miễn Phí Giao Hàng</h3>
              <p className="text-sm text-muted-foreground">
                Giao hàng miễn phí nội thành HCM & Hà Nội
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-accent/30">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌸</span>
              </div>
              <h3 className="mb-2">Hoa Tươi 100%</h3>
              <p className="text-sm text-muted-foreground">
                Cam kết hoa tươi mới mỗi ngày
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-accent/30">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⏰</span>
              </div>
              <h3 className="mb-2">Giao Hàng Đúng Giờ</h3>
              <p className="text-sm text-muted-foreground">
                Đảm bảo giao hàng đúng thời gian yêu cầu
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}