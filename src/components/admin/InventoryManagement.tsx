import { AlertTriangle, Plus } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { products } from '../../lib/mockData';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function InventoryManagement() {
  return (
    <div>
      <div className="mb-6">
        <h1>Inventory Management</h1>
        <p className="text-muted-foreground">Monitor and manage stock levels</p>
      </div>

      {/* Low Stock Alert */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5" />
        <div>
          <h4 className="text-amber-900 mb-1">Low Stock Alert</h4>
          <p className="text-sm text-amber-700">
            5 products have low stock levels and need restocking soon.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Product Name</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Current Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id} className={product.stock < 20 ? 'bg-amber-50/50' : ''}>
                <TableCell>
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                </TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.sku}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell>
                  <span className={product.stock < 20 ? 'text-amber-600' : ''}>
                    {product.stock} units
                  </span>
                </TableCell>
                <TableCell>
                  {product.stock > 20 ? (
                    <Badge className="bg-green-500 text-white">In Stock</Badge>
                  ) : product.stock > 0 ? (
                    <Badge className="bg-amber-500 text-white">Low Stock</Badge>
                  ) : (
                    <Badge className="bg-gray-500 text-white">Out of Stock</Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">
                  <Button size="sm" variant="outline" className="gap-2">
                    <Plus className="w-4 h-4" />
                    Restock
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
