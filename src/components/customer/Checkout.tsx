import { useState } from 'react';
import { Calendar, Check } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { CartItem } from './ShoppingCart';

interface CheckoutProps {
  items: CartItem[];
  total: number;
  onComplete: () => void;
  onBack: () => void;
}

export function Checkout({ items, total, onComplete, onBack }: CheckoutProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    message: '',
    deliveryDate: '',
    deliveryTime: '',
    paymentMethod: 'cod'
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleSubmit = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="mb-4">Thông tin người nhận</h3>
            <div>
              <Label htmlFor="name">Họ và tên *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Nhập họ tên người nhận"
                className="rounded-full"
              />
            </div>
            <div>
              <Label htmlFor="phone">Số điện thoại *</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Nhập số điện thoại"
                className="rounded-full"
              />
            </div>
            <div>
              <Label htmlFor="address">Địa chỉ giao hàng *</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Nhập địa chỉ đầy đủ"
                className="rounded-xl"
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="message">Lời nhắn (tùy chọn)</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Lời nhắn trên thiệp"
                className="rounded-xl"
                rows={3}
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h3 className="mb-4">Thời gian giao hàng</h3>
            <div>
              <Label htmlFor="date">Ngày giao hàng *</Label>
              <div className="relative">
                <Input
                  id="date"
                  type="date"
                  value={formData.deliveryDate}
                  onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
                  className="rounded-full"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              </div>
            </div>
            <div>
              <Label>Khung giờ giao hàng *</Label>
              <RadioGroup
                value={formData.deliveryTime}
                onValueChange={(value) => setFormData({ ...formData, deliveryTime: value })}
                className="space-y-3 mt-2"
              >
                <div className="flex items-center space-x-2 border rounded-full p-3 cursor-pointer hover:bg-accent/30">
                  <RadioGroupItem value="morning" id="morning" />
                  <Label htmlFor="morning" className="flex-1 cursor-pointer">
                    Buổi sáng (8:00 - 12:00)
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-full p-3 cursor-pointer hover:bg-accent/30">
                  <RadioGroupItem value="afternoon" id="afternoon" />
                  <Label htmlFor="afternoon" className="flex-1 cursor-pointer">
                    Buổi chiều (13:00 - 17:00)
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-full p-3 cursor-pointer hover:bg-accent/30">
                  <RadioGroupItem value="evening" id="evening" />
                  <Label htmlFor="evening" className="flex-1 cursor-pointer">
                    Buổi tối (18:00 - 21:00)
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <h3 className="mb-4">Phương thức thanh toán</h3>
            <RadioGroup
              value={formData.paymentMethod}
              onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}
              className="space-y-3"
            >
              <div className="flex items-center space-x-2 border rounded-xl p-4 cursor-pointer hover:bg-accent/30">
                <RadioGroupItem value="cod" id="cod" />
                <Label htmlFor="cod" className="flex-1 cursor-pointer">
                  <div>
                    <p>Thanh toán khi nhận hàng (COD)</p>
                    <p className="text-sm text-muted-foreground">
                      Thanh toán bằng tiền mặt khi nhận hàng
                    </p>
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 border rounded-xl p-4 cursor-pointer hover:bg-accent/30">
                <RadioGroupItem value="bank" id="bank" />
                <Label htmlFor="bank" className="flex-1 cursor-pointer">
                  <div>
                    <p>Chuyển khoản ngân hàng</p>
                    <p className="text-sm text-muted-foreground">
                      Chuyển khoản qua tài khoản ngân hàng
                    </p>
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 border rounded-xl p-4 cursor-pointer hover:bg-accent/30">
                <RadioGroupItem value="ewallet" id="ewallet" />
                <Label htmlFor="ewallet" className="flex-1 cursor-pointer">
                  <div>
                    <p>Ví điện tử (Momo, ZaloPay)</p>
                    <p className="text-sm text-muted-foreground">
                      Thanh toán qua ví điện tử
                    </p>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          </div>
        );

      case 4:
        return (
          <div>
            <h3 className="mb-6">Xác nhận đơn hàng</h3>
            <div className="space-y-4 bg-accent/20 rounded-xl p-6 mb-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Người nhận</p>
                <p>{formData.name} - {formData.phone}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Địa chỉ</p>
                <p>{formData.address}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Thời gian giao</p>
                <p>{formData.deliveryDate} - {formData.deliveryTime}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Phương thức thanh toán</p>
                <p>
                  {formData.paymentMethod === 'cod' && 'Thanh toán khi nhận hàng'}
                  {formData.paymentMethod === 'bank' && 'Chuyển khoản ngân hàng'}
                  {formData.paymentMethod === 'ewallet' && 'Ví điện tử'}
                </p>
              </div>
            </div>

            <div className="bg-white border rounded-xl p-4 mb-4">
              <h4 className="mb-3">Sản phẩm đã chọn</h4>
              {items.map((item) => (
                <div key={item.id} className="flex justify-between py-2">
                  <span className="text-sm">{item.name} x {item.quantity}</span>
                  <span className="text-sm">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
              <div className="border-t pt-3 mt-3 flex justify-between">
                <span>Tổng cộng</span>
                <span className="text-xl text-primary">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8">Thanh Toán</h1>

      <div className="max-w-4xl mx-auto">
        {/* Steps */}
        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  s <= step ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
                }`}
              >
                {s < step ? <Check className="w-5 h-5" /> : s}
              </div>
              {s < 4 && (
                <div
                  className={`flex-1 h-1 mx-2 ${
                    s < step ? 'bg-primary' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-xl border p-6">
            {renderStepContent()}

            <div className="flex gap-3 mt-6">
              {step > 1 && (
                <Button
                  variant="outline"
                  onClick={() => setStep(step - 1)}
                  className="flex-1 rounded-full"
                >
                  Quay lại
                </Button>
              )}
              <Button
                onClick={handleSubmit}
                className="flex-1 bg-primary hover:bg-primary/90 rounded-full"
              >
                {step === 4 ? 'Hoàn tất đơn hàng' : 'Tiếp tục'}
              </Button>
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white rounded-xl border p-6 sticky top-24">
              <h4 className="mb-4">Tóm tắt đơn hàng</h4>
              <div className="space-y-2 mb-4 pb-4 border-b">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.name} x{item.quantity}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between">
                <span>Tổng cộng</span>
                <span className="text-xl text-primary">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
