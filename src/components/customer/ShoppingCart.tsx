import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Button } from '../ui/button';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface ShoppingCartProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

export function ShoppingCart({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  onContinueShopping
}: ShoppingCartProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * 0.05; // 5% discount
  const total = subtotal - discount;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-primary" />
          </div>
          <h2 className="mb-4">Giỏ hàng của bạn đang trống!</h2>
          <p className="text-muted-foreground mb-6">
            Hãy thêm sản phẩm yêu thích vào giỏ hàng để tiếp tục mua sắm
          </p>
          <Button
            onClick={onContinueShopping}
            className="bg-primary hover:bg-primary/90 rounded-full px-8"
          >
            Tiếp tục mua hàng
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8">Giỏ Hàng Của Bạn</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border divide-y">
            {items.map((item) => (
              <div key={item.id} className="p-4 flex gap-4">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />

                <div className="flex-1">
                  <h3 className="mb-2">{item.name}</h3>
                  <p className="text-primary mb-3">{formatPrice(item.price)}</p>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center border rounded-full">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="rounded-full h-8 w-8"
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-10 text-center text-sm">{item.quantity}</span>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="rounded-full h-8 w-8"
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>

                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => onRemoveItem(item.id)}
                      className="text-destructive hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-primary">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Button
            variant="ghost"
            onClick={onContinueShopping}
            className="mt-4"
          >
            ← Tiếp tục mua hàng
          </Button>
        </div>

        {/* Order Summary */}
        <div>
          <div className="bg-white rounded-xl border p-6 sticky top-24">
            <h3 className="mb-4">Tóm Tắt Đơn Hàng</h3>

            <div className="space-y-3 mb-4 pb-4 border-b">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tạm tính</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Giảm giá</span>
                <span className="text-green-600">-{formatPrice(discount)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Phí giao hàng</span>
                <span className="text-green-600">Miễn phí</span>
              </div>
            </div>

            <div className="flex justify-between mb-6">
              <span>Tổng cộng</span>
              <span className="text-xl text-primary">{formatPrice(total)}</span>
            </div>

            <Button
              onClick={onCheckout}
              className="w-full bg-primary hover:bg-primary/90 rounded-full"
            >
              Thanh toán
            </Button>

            <div className="mt-4 p-3 bg-accent/30 rounded-lg">
              <p className="text-xs text-center">
                🎁 Miễn phí thiệp chúc mừng
                <br />
                🚚 Giao hàng trong 2-4 giờ
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
