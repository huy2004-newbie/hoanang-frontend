import { Package, Eye } from 'lucide-react';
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
import { Order } from '../../lib/mockData';

interface OrderHistoryProps {
  orders: Order[];
  onViewOrder: (order: Order) => void;
}

export function OrderHistory({ orders, onViewOrder }: OrderHistoryProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const getStatusBadge = (status: Order['status']) => {
    const statusConfig = {
      pending: { label: 'Chờ xử lý', className: 'bg-yellow-500' },
      processing: { label: 'Đang xử lý', className: 'bg-blue-500' },
      shipped: { label: 'Đang giao', className: 'bg-purple-500' },
      delivered: { label: 'Đã giao', className: 'bg-green-500' },
      cancelled: { label: 'Đã hủy', className: 'bg-gray-500' }
    };

    const config = statusConfig[status];
    return (
      <Badge className={`${config.className} text-white`}>
        {config.label}
      </Badge>
    );
  };

  if (orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
            <Package className="w-12 h-12 text-primary" />
          </div>
          <h2 className="mb-4">Chưa có đơn hàng nào</h2>
          <p className="text-muted-foreground mb-6">
            Bạn chưa có đơn hàng nào. Hãy khám phá và đặt hàng ngay!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="mb-8">Đơn Hàng Của Tôi</h1>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white rounded-xl border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Mã đơn hàng</TableHead>
              <TableHead>Ngày đặt</TableHead>
              <TableHead>Tổng tiền</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead>Thanh toán</TableHead>
              <TableHead className="text-right">Thao tác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>{order.id}</TableCell>
                <TableCell>
                  {new Date(order.date).toLocaleDateString('vi-VN')}
                </TableCell>
                <TableCell className="text-primary">
                  {formatPrice(order.total)}
                </TableCell>
                <TableCell>{getStatusBadge(order.status)}</TableCell>
                <TableCell>{order.paymentMethod}</TableCell>
                <TableCell className="text-right">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onViewOrder(order)}
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Xem
                  </Button>
                  {order.status === 'pending' && (
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:text-destructive"
                    >
                      Hủy đơn
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-white rounded-xl border p-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-sm text-muted-foreground">Mã đơn hàng</p>
                <p>{order.id}</p>
              </div>
              {getStatusBadge(order.status)}
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Ngày đặt:</span>
                <span>{new Date(order.date).toLocaleDateString('vi-VN')}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tổng tiền:</span>
                <span className="text-primary">{formatPrice(order.total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Thanh toán:</span>
                <span>{order.paymentMethod}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => onViewOrder(order)}
                className="flex-1 rounded-full"
              >
                <Eye className="w-4 h-4 mr-2" />
                Xem chi tiết
              </Button>
              {order.status === 'pending' && (
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 rounded-full text-destructive border-destructive hover:bg-destructive/10"
                >
                  Hủy đơn
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
