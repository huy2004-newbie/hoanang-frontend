import { useState } from 'react';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../ui/alert-dialog';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Product } from '../../lib/mockData';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface ProductManagementProps {
  products: Product[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onUpdateProduct: (id: string, product: Omit<Product, 'id'>) => void;
  onDeleteProduct: (id: string) => void;
}

export function ProductManagement({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct
}: ProductManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [deleteProductId, setDeleteProductId] = useState<string | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    price: '',
    oldPrice: '',
    discount: '',
    stock: '',
    sku: '',
    image: '',
    rating: '4.5',
    reviews: '0'
  });

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      description: '',
      price: '',
      oldPrice: '',
      discount: '',
      stock: '',
      sku: '',
      image: '',
      rating: '4.5',
      reviews: '0'
    });
  };

  const handleAddProduct = () => {
    const newProduct: Omit<Product, 'id'> = {
      name: formData.name,
      category: formData.category,
      description: formData.description,
      price: Number(formData.price),
      oldPrice: formData.oldPrice ? Number(formData.oldPrice) : undefined,
      discount: formData.discount ? Number(formData.discount) : undefined,
      stock: Number(formData.stock),
      sku: formData.sku,
      image: formData.image || 'https://images.unsplash.com/photo-1672243691196-9b7f64cce1c0?w=400',
      rating: Number(formData.rating),
      reviews: Number(formData.reviews)
    };

    onAddProduct(newProduct);
    resetForm();
    setIsAddDialogOpen(false);
  };

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      description: product.description,
      price: String(product.price),
      oldPrice: product.oldPrice ? String(product.oldPrice) : '',
      discount: product.discount ? String(product.discount) : '',
      stock: String(product.stock),
      sku: product.sku,
      image: product.image,
      rating: String(product.rating),
      reviews: String(product.reviews)
    });
    setIsEditDialogOpen(true);
  };

  const handleUpdateProduct = () => {
    if (!editingProduct) return;

    const updatedProduct: Omit<Product, 'id'> = {
      name: formData.name,
      category: formData.category,
      description: formData.description,
      price: Number(formData.price),
      oldPrice: formData.oldPrice ? Number(formData.oldPrice) : undefined,
      discount: formData.discount ? Number(formData.discount) : undefined,
      stock: Number(formData.stock),
      sku: formData.sku,
      image: formData.image || 'https://images.unsplash.com/photo-1672243691196-9b7f64cce1c0?w=400',
      rating: Number(formData.rating),
      reviews: Number(formData.reviews)
    };

    onUpdateProduct(editingProduct.id, updatedProduct);
    resetForm();
    setEditingProduct(null);
    setIsEditDialogOpen(false);
  };

  const handleDeleteConfirm = () => {
    if (deleteProductId) {
      onDeleteProduct(deleteProductId);
      setDeleteProductId(null);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' ||
                         (statusFilter === 'active' && product.stock > 20) ||
                         (statusFilter === 'low' && product.stock > 0 && product.stock <= 20) ||
                         (statusFilter === 'out' && product.stock === 0);
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const ProductFormFields = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Tên sản phẩm *</Label>
          <Input
            id="name"
            placeholder="Nhập tên sản phẩm"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="category">Danh mục *</Label>
          <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
            <SelectTrigger id="category">
              <SelectValue placeholder="Chọn danh mục" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Hoa Sinh Nhật">Hoa Sinh Nhật</SelectItem>
              <SelectItem value="Hoa Khai Trương">Hoa Khai Trương</SelectItem>
              <SelectItem value="Lan Hồ Điệp">Lan Hồ Điệp</SelectItem>
              <SelectItem value="Hoa Tươi">Hoa Tươi</SelectItem>
              <SelectItem value="Hoa Cưới">Hoa Cưới</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div>
        <Label htmlFor="description">Mô tả</Label>
        <Textarea
          id="description"
          rows={3}
          placeholder="Mô tả sản phẩm"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div>
          <Label htmlFor="price">Giá bán *</Label>
          <Input
            id="price"
            type="number"
            placeholder="0"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="oldPrice">Giá cũ</Label>
          <Input
            id="oldPrice"
            type="number"
            placeholder="0"
            value={formData.oldPrice}
            onChange={(e) => setFormData({ ...formData, oldPrice: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="discount">Giảm giá (%)</Label>
          <Input
            id="discount"
            type="number"
            placeholder="0"
            value={formData.discount}
            onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="stock">Số lượng *</Label>
          <Input
            id="stock"
            type="number"
            placeholder="0"
            value={formData.stock}
            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="sku">Mã SKU *</Label>
          <Input
            id="sku"
            placeholder="FC-XXX000"
            value={formData.sku}
            onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
          />
        </div>
      </div>
      <div>
        <Label htmlFor="image">URL hình ảnh</Label>
        <Input
          id="image"
          placeholder="https://..."
          value={formData.image}
          onChange={(e) => setFormData({ ...formData, image: e.target.value })}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="rating">Đánh giá (1-5)</Label>
          <Input
            id="rating"
            type="number"
            step="0.1"
            min="1"
            max="5"
            placeholder="4.5"
            value={formData.rating}
            onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
          />
        </div>
        <div>
          <Label htmlFor="reviews">Số lượt đánh giá</Label>
          <Input
            id="reviews"
            type="number"
            placeholder="0"
            value={formData.reviews}
            onChange={(e) => setFormData({ ...formData, reviews: e.target.value })}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1>Quản Lý Sản Phẩm</h1>
          <p className="text-muted-foreground">Quản lý danh sách sản phẩm hoa</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 gap-2" onClick={resetForm}>
              <Plus className="w-4 h-4" />
              Thêm Sản Phẩm Mới
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Thêm Sản Phẩm Mới</DialogTitle>
            </DialogHeader>
            <ProductFormFields />
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setIsAddDialogOpen(false);
                  resetForm();
                }}
                className="flex-1"
              >
                Hủy
              </Button>
              <Button
                className="flex-1 bg-primary hover:bg-primary/90"
                onClick={handleAddProduct}
                disabled={!formData.name || !formData.category || !formData.price || !formData.stock || !formData.sku}
              >
                Lưu Sản Phẩm
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Chỉnh Sửa Sản Phẩm</DialogTitle>
          </DialogHeader>
          <ProductFormFields />
          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => {
                setIsEditDialogOpen(false);
                setEditingProduct(null);
                resetForm();
              }}
              className="flex-1"
            >
              Hủy
            </Button>
            <Button
              className="flex-1 bg-primary hover:bg-primary/90"
              onClick={handleUpdateProduct}
              disabled={!formData.name || !formData.category || !formData.price || !formData.stock || !formData.sku}
            >
              Cập Nhật
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteProductId} onOpenChange={() => setDeleteProductId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Xác nhận xóa sản phẩm</AlertDialogTitle>
            <AlertDialogDescription>
              Bạn có chắc chắn muốn xóa sản phẩm này? Hành động này không thể hoàn tác.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm} className="bg-destructive hover:bg-destructive/90">
              Xóa
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Filters */}
      <div className="bg-white rounded-xl border p-4 mb-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Tìm kiếm sản phẩm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả danh mục</SelectItem>
              <SelectItem value="Hoa Sinh Nhật">Hoa Sinh Nhật</SelectItem>
              <SelectItem value="Hoa Khai Trương">Hoa Khai Trương</SelectItem>
              <SelectItem value="Lan Hồ Điệp">Lan Hồ Điệp</SelectItem>
              <SelectItem value="Hoa Tươi">Hoa Tươi</SelectItem>
              <SelectItem value="Hoa Cưới">Hoa Cưới</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả trạng thái</SelectItem>
              <SelectItem value="active">Còn hàng</SelectItem>
              <SelectItem value="low">Sắp hết</SelectItem>
              <SelectItem value="out">Hết hàng</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Hình ảnh</TableHead>
                <TableHead>Tên sản phẩm</TableHead>
                <TableHead>Danh mục</TableHead>
                <TableHead>Giá bán</TableHead>
                <TableHead>Tồn kho</TableHead>
                <TableHead>Trạng thái</TableHead>
                <TableHead className="text-right">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    Không tìm thấy sản phẩm nào
                  </TableCell>
                </TableRow>
              ) : (
                filteredProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                    </TableCell>
                    <TableCell>
                      <div>
                        <p>{product.name}</p>
                        <p className="text-xs text-muted-foreground">{product.sku}</p>
                      </div>
                    </TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell className="text-primary">{formatPrice(product.price)}</TableCell>
                    <TableCell>
                      <span className={product.stock < 20 && product.stock > 0 ? 'text-amber-500' : product.stock === 0 ? 'text-destructive' : ''}>
                        {product.stock}
                      </span>
                    </TableCell>
                    <TableCell>
                      {product.stock > 20 ? (
                        <Badge className="bg-green-500 text-white">Còn hàng</Badge>
                      ) : product.stock > 0 ? (
                        <Badge className="bg-amber-500 text-white">Sắp hết</Badge>
                      ) : (
                        <Badge className="bg-gray-500 text-white">Hết hàng</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button size="icon" variant="ghost" onClick={() => handleEditClick(product)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => setDeleteProductId(product.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <div className="mt-4 text-sm text-muted-foreground">
        Hiển thị {filteredProducts.length} trên tổng {products.length} sản phẩm
      </div>
    </div>
  );
}
