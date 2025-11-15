import { Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary border-t border-gray-200 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white text-xl">🌸</span>
              </div>
              <div>
                <h3 className="text-primary">FlowerCorner</h3>
                <p className="text-xs text-muted-foreground">Say it with Flowers</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Chuyên cung cấp hoa tươi cao cấp, giao hàng miễn phí nội thành HCM & Hà Nội
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4">Liên Hệ</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-sm">
                <Phone className="w-4 h-4 text-primary mt-0.5" />
                <div>
                  <p>1900 633 045 (HCM)</p>
                  <p>094 200 7921 (HN)</p>
                </div>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <Mail className="w-4 h-4 text-primary mt-0.5" />
                <p>info@flowercorner.vn</p>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 text-primary mt-0.5" />
                <p>123 Nguyễn Huệ, Q1, TP.HCM</p>
              </div>
            </div>
          </div>

          {/* Policies */}
          <div>
            <h4 className="mb-4">Chính Sách</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Chính sách giao hàng
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Chính sách đổi trả
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Chính sách bảo mật
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Điều khoản sử dụng
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-4">Kết Nối Với Chúng Tôi</h4>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <div className="mt-6">
              <p className="text-sm text-muted-foreground mb-2">Phương thức thanh toán</p>
              <div className="flex gap-2">
                <div className="px-3 py-1 bg-white rounded text-xs border">COD</div>
                <div className="px-3 py-1 bg-white rounded text-xs border">Banking</div>
                <div className="px-3 py-1 bg-white rounded text-xs border">E-Wallet</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-300 mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 FlowerCorner. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
