import { useState } from 'react';
import { Search, ShoppingCart, User, Menu, X, Phone } from 'lucide-react';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';

interface HeaderProps {
  cartItemCount: number;
  onNavigate: (page: string) => void;
}

export function Header({ cartItemCount, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    'Hoa Sinh Nhật',
    'Hoa Khai Trương',
    'Lan Hồ Điệp',
    'Chủ Đề',
    'Thiết Kế',
    'Hoa Tươi',
    'Hoa Tươi Giảm 30%'
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white text-xl">🌸</span>
              </div>
              <div>
                <h1 className="text-primary">FlowerCorner</h1>
                <p className="text-xs text-muted-foreground">Say it with Flowers</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {menuItems.map((item) => (
                <button
                  key={item}
                  className="text-sm text-foreground hover:text-primary transition-colors"
                >
                  {item}
                </button>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              {/* Search - Desktop */}
              <div className="hidden md:flex items-center bg-secondary rounded-full px-4 py-2 w-64">
                <Search className="w-4 h-4 text-muted-foreground mr-2" />
                <Input
                  placeholder="Tìm kiếm..."
                  className="bg-transparent border-0 focus-visible:ring-0 p-0 h-auto"
                />
              </div>

              {/* Account */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <User className="w-5 h-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onNavigate('login')}>
                    Đăng nhập
                  </DropdownMenuItem>
                  <DropdownMenuItem>Đăng ký</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onNavigate('orders')}>
                    Đơn hàng của tôi
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Cart */}
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full relative"
                onClick={() => onNavigate('cart')}
              >
                <ShoppingCart className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 bg-primary text-white px-1.5 min-w-5 h-5 flex items-center justify-center">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>

              {/* Mobile Menu Toggle */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Hotline */}
          <div className="hidden md:flex items-center gap-4 pb-3 text-sm text-muted-foreground">
            <Phone className="w-4 h-4 text-primary" />
            <span>HOTLINE: 1900 633 045 (HCM) | 094 200 7921 (HN)</span>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-gray-200 bg-white">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
            {menuItems.map((item) => (
              <button
                key={item}
                className="text-left py-2 text-foreground hover:text-primary transition-colors"
              >
                {item}
              </button>
            ))}
            <div className="pt-2 border-t">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" />
                <span>1900 633 045</span>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
