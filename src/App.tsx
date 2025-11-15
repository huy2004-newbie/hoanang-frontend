import { useState } from 'react';
import { toast, Toaster } from 'sonner@2.0.3';

// Customer Components
import { Header } from './components/customer/Header';
import { Footer } from './components/customer/Footer';
import { FloatingActions } from './components/customer/FloatingActions';
import { HomePage } from './components/customer/HomePage';
import { ProductDetail } from './components/customer/ProductDetail';
import { ShoppingCart, CartItem } from './components/customer/ShoppingCart';
import { Checkout } from './components/customer/Checkout';
import { OrderHistory } from './components/customer/OrderHistory';
import { LoginRegister } from './components/customer/LoginRegister';

// Admin Components
import { AdminLayout } from './components/admin/AdminLayout';
import { Dashboard } from './components/admin/Dashboard';
import { ProductManagement } from './components/admin/ProductManagement';
import { OrderManagement } from './components/admin/OrderManagement';
import { CustomerManagement } from './components/admin/CustomerManagement';
import { PromotionManagement } from './components/admin/PromotionManagement';
import { InventoryManagement } from './components/admin/InventoryManagement';
import { Reports } from './components/admin/Reports';
import { Settings } from './components/admin/Settings';

// Data
import { Product, products as initialProducts, orders } from './lib/mockData';
import { Button } from './components/ui/button';

type CustomerPage = 'home' | 'product' | 'cart' | 'checkout' | 'orders' | 'login' | 'order-success';
type AdminPage = 'dashboard' | 'products' | 'orders' | 'customers' | 'promotions' | 'inventory' | 'reports' | 'settings';

export default function App() {
  const [mode, setMode] = useState<'customer' | 'admin'>('customer');
  const [currentPage, setCurrentPage] = useState<CustomerPage>('home');
  const [adminPage, setAdminPage] = useState<AdminPage>('dashboard');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<Product[]>(initialProducts);

  // Product management handlers
  const handleAddProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: `${Date.now()}` // Simple ID generation
    };
    setProducts([...products, newProduct]);
    toast.success('Đã thêm sản phẩm mới!', {
      description: newProduct.name
    });
  };

  const handleUpdateProduct = (id: string, updatedProduct: Omit<Product, 'id'>) => {
    setProducts(products.map(p => 
      p.id === id ? { ...updatedProduct, id } : p
    ));
    toast.success('Đã cập nhật sản phẩm!');
  };

  const handleDeleteProduct = (id: string) => {
    const product = products.find(p => p.id === id);
    setProducts(products.filter(p => p.id !== id));
    // Also remove from cart if exists
    setCartItems(cartItems.filter(item => item.id !== id));
    toast.success('Đã xóa sản phẩm!', {
      description: product?.name
    });
  };

  // Handle add to cart
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCartItems([...cartItems, {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity
      }]);
    }
    
    toast.success('Đã thêm vào giỏ hàng!', {
      description: `${product.name} x${quantity}`
    });
  };

  // Handle update cart quantity
  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(id);
    } else {
      setCartItems(cartItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  // Handle remove item
  const handleRemoveItem = (id: string) => {
    setCartItems(cartItems.filter(item => item.id !== id));
    toast.success('Đã xóa sản phẩm khỏi giỏ hàng');
  };

  // Handle view product
  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product');
  };

  // Handle checkout
  const handleCheckout = () => {
    setCurrentPage('checkout');
  };

  // Handle checkout complete
  const handleCheckoutComplete = () => {
    setCurrentPage('order-success');
    setCartItems([]);
    toast.success('Đặt hàng thành công!', {
      description: 'Cảm ơn bạn đã đặt hàng. Chúng tôi sẽ liên hệ sớm nhất.'
    });
  };

  // Calculate cart total
  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Render customer pages
  const renderCustomerPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage products={products} onAddToCart={handleAddToCart} onViewProduct={handleViewProduct} />;
      
      case 'product':
        return selectedProduct ? (
          <ProductDetail
            product={selectedProduct}
            onAddToCart={handleAddToCart}
            onBack={() => setCurrentPage('home')}
          />
        ) : null;
      
      case 'cart':
        return (
          <ShoppingCart
            items={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onCheckout={handleCheckout}
            onContinueShopping={() => setCurrentPage('home')}
          />
        );
      
      case 'checkout':
        return (
          <Checkout
            items={cartItems}
            total={cartTotal}
            onComplete={handleCheckoutComplete}
            onBack={() => setCurrentPage('cart')}
          />
        );
      
      case 'order-success':
        return (
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-md mx-auto text-center">
              <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-white text-5xl">✓</span>
              </div>
              <h1 className="mb-4 text-green-600">Đặt Hàng Thành Công!</h1>
              <p className="text-muted-foreground mb-8">
                Cảm ơn bạn đã đặt hàng tại FlowerCorner. Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.
              </p>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setCurrentPage('orders')}
                  className="flex-1 rounded-full"
                >
                  Xem đơn hàng
                </Button>
                <Button
                  onClick={() => setCurrentPage('home')}
                  className="flex-1 bg-primary hover:bg-primary/90 rounded-full"
                >
                  Tiếp tục mua hàng
                </Button>
              </div>
            </div>
          </div>
        );
      
      case 'orders':
        return (
          <OrderHistory
            orders={orders}
            onViewOrder={(order) => console.log('View order:', order)}
          />
        );
      
      case 'login':
        return <LoginRegister onLogin={() => setCurrentPage('home')} />;
      
      default:
        return <HomePage onAddToCart={handleAddToCart} onViewProduct={handleViewProduct} />;
    }
  };

  // Render admin pages
  const renderAdminPage = () => {
    switch (adminPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'products':
        return <ProductManagement
          products={products}
          onAddProduct={handleAddProduct}
          onUpdateProduct={handleUpdateProduct}
          onDeleteProduct={handleDeleteProduct}
        />;
      case 'orders':
        return <OrderManagement />;
      case 'customers':
        return <CustomerManagement />;
      case 'promotions':
        return <PromotionManagement />;
      case 'inventory':
        return <InventoryManagement />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  if (mode === 'admin') {
    return (
      <div className="min-h-screen">
        <AdminLayout
          currentPage={adminPage}
          onNavigate={(page) => setAdminPage(page as AdminPage)}
          onBackToCustomer={() => setMode('customer')}
        >
          {renderAdminPage()}
        </AdminLayout>
        <Toaster position="top-right" richColors />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onNavigate={(page) => setCurrentPage(page as CustomerPage)}
      />
      
      <main className="flex-1">
        {renderCustomerPage()}
      </main>
      
      <Footer />
      <FloatingActions />
      
      {/* Admin Access Button - Only for demo */}
      <Button
        onClick={() => setMode('admin')}
        className="fixed bottom-24 left-6 bg-gray-800 hover:bg-gray-900 rounded-full shadow-lg z-40"
        size="sm"
      >
        🔐 Admin Panel
      </Button>
      
      <Toaster position="top-right" richColors />
    </div>
  );
}