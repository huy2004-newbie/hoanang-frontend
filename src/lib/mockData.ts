export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  image: string;
  stock: number;
  sku: string;
  description: string;
  rating: number;
  reviews: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  date: string;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: string;
  items: {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }[];
  deliveryAddress: string;
  deliveryTime: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  ordersCount: number;
  joinedDate: string;
}

export interface Promotion {
  id: string;
  code: string;
  description: string;
  discount: number;
  expiryDate: string;
  status: 'active' | 'expired';
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Hoa Hồng Phấn Pastel',
    category: 'Hoa Sinh Nhật',
    price: 350000,
    oldPrice: 450000,
    discount: 19,
    image: 'https://images.unsplash.com/photo-1672243691196-9b7f64cce1c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaW5rJTIwcm9zZXMlMjBib3VxdWV0fGVufDF8fHx8MTc2MjU3NjQ1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 45,
    sku: 'FC-HR001',
    description: 'Bó hoa hồng Ecuador phấn pastel tươi mới, thích hợp cho sinh nhật, kỷ niệm',
    rating: 4.8,
    reviews: 124
  },
  {
    id: '2',
    name: 'Lan Hồ Điệp Trắng Cao Cấp',
    category: 'Lan Hồ Điệp',
    price: 1200000,
    oldPrice: 1500000,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1624998113087-37073f21bce1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmNoaWQlMjBmbG93ZXJzfGVufDF8fHx8MTc2MjU3ODEzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 12,
    sku: 'FC-LHD002',
    description: 'Chậu lan hồ điệp trắng 5 cành, sang trọng cho khai trương, tân gia',
    rating: 5.0,
    reviews: 89
  },
  {
    id: '3',
    name: 'Bó Hoa Sinh Nhật Mix',
    category: 'Hoa Sinh Nhật',
    price: 420000,
    oldPrice: 600000,
    discount: 30,
    image: 'https://images.unsplash.com/photo-1689061732262-2f8a68fa99cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMGZsb3dlciUyMGFycmFuZ2VtZW50fGVufDF8fHx8MTc2MjY2ODcwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 28,
    sku: 'FC-SN003',
    description: 'Bó hoa sinh nhật mix hoa hồng, cẩm chướng, baby nhiều màu sắc rực rỡ',
    rating: 4.9,
    reviews: 156
  },
  {
    id: '4',
    name: 'Giỏ Hoa Khai Trương',
    category: 'Hoa Khai Trương',
    price: 800000,
    oldPrice: 1000000,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1701119897887-c98a85a54afe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG93ZXIlMjBzaG9wJTIwYm91cXVldHxlbnwxfHx8fDE3NjI2MjQxNDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 18,
    sku: 'FC-KT004',
    description: 'Giỏ hoa tươi khai trương sang trọng, gồm nhiều loại hoa cao cấp',
    rating: 4.7,
    reviews: 78
  },
  {
    id: '5',
    name: 'Tulip Hà Lan Mix Color',
    category: 'Hoa Tươi',
    price: 550000,
    oldPrice: 700000,
    discount: 21,
    image: 'https://images.unsplash.com/photo-1589994160839-163cd867cfe8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dWxpcHMlMjBib3VxdWV0fGVufDF8fHx8MTc2MjY2ODcwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 35,
    sku: 'FC-TL005',
    description: 'Bó tulip Hà Lan nhập khẩu mix nhiều màu, tươi mới hàng ngày',
    rating: 4.8,
    reviews: 92
  },
  {
    id: '6',
    name: 'Lily Trắng Tinh Khôi',
    category: 'Hoa Tươi',
    price: 380000,
    oldPrice: 480000,
    discount: 21,
    image: 'https://images.unsplash.com/photo-1653267409726-a77cd6b3aa78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaWx5JTIwZmxvd2VycyUyMHdoaXRlfGVufDF8fHx8MTc2MjU2ODY1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 22,
    sku: 'FC-LY006',
    description: 'Bó hoa lily trắng thanh khiết, phù hợp tặng mẹ, người thương',
    rating: 4.9,
    reviews: 67
  },
  {
    id: '7',
    name: 'Hoa Hướng Dương Tươi Sáng',
    category: 'Hoa Tươi',
    price: 320000,
    oldPrice: 400000,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1629386255808-c3ceb405173c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5mbG93ZXIlMjBib3VxdWV0fGVufDF8fHx8MTc2MjgyMjIyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 40,
    sku: 'FC-HD007',
    description: 'Bó hoa hướng dương tươi sáng, mang ý nghĩa may mắn và thành công',
    rating: 4.7,
    reviews: 110
  },
  {
    id: '8',
    name: 'Hoa Mẫu Đơn Phấn',
    category: 'Hoa Sinh Nhật',
    price: 650000,
    oldPrice: 850000,
    discount: 24,
    image: 'https://images.unsplash.com/photo-1588457776180-4206b4909301?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9ueSUyMGZsb3dlcnMlMjBwaW5rfGVufDF8fHx8MTc2Mjg5Mjc5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 15,
    sku: 'FC-MD008',
    description: 'Bó hoa mẫu đơn phấn cao cấp, sang trọng và quý phái',
    rating: 5.0,
    reviews: 48
  },
  {
    id: '9',
    name: 'Cẩm Chướng Nhiều Màu',
    category: 'Hoa Tươi',
    price: 280000,
    oldPrice: 350000,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1680525883520-711d30b9a77a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJuYXRpb24lMjBib3VxdWV0fGVufDF8fHx8MTc2MjkyMzA5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 50,
    sku: 'FC-CC009',
    description: 'Bó cẩm chướng mix màu rực rỡ, bền lâu và thơm ngát',
    rating: 4.6,
    reviews: 135
  },
  {
    id: '10',
    name: 'Cẩm Tú Cầu Xanh',
    category: 'Hoa Tươi',
    price: 480000,
    oldPrice: 600000,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1629379555555-79c361b3736b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoeWRyYW5nZWElMjBmbG93ZXJzJTIwYmx1ZXxlbnwxfHx8fDE3NjI5MjMwOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 25,
    sku: 'FC-CTC010',
    description: 'Bó cẩm tú cầu xanh độc đáo, tượng trưng cho sự chân thành',
    rating: 4.8,
    reviews: 73
  },
  {
    id: '11',
    name: 'Hoa Cúc Họa Mi',
    category: 'Hoa Tươi',
    price: 300000,
    image: 'https://images.unsplash.com/photo-1666513446561-ab9755ab5250?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHJ5c2FudGhlbXVtJTIwZmxvd2Vyc3xlbnwxfHx8fDE3NjI5MjMwOTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 60,
    sku: 'FC-CHM011',
    description: 'Bó hoa cúc họa mi trắng tinh khôi, đơn giản mà thanh lịch',
    rating: 4.5,
    reviews: 95
  },
  {
    id: '12',
    name: 'Hoa Đồng Tiền Rực Rỡ',
    category: 'Hoa Sinh Nhật',
    price: 390000,
    oldPrice: 500000,
    discount: 22,
    image: 'https://images.unsplash.com/photo-1616887749458-1b5fcd9f483a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZXJiZXJhJTIwZGFpc3klMjBmbG93ZXJzfGVufDF8fHx8MTc2MjkyMzA5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 33,
    sku: 'FC-DT012',
    description: 'Bó hoa đồng tiền mix màu tươi vui, phù hợp mọi dịp',
    rating: 4.7,
    reviews: 88
  },
  {
    id: '13',
    name: 'Lavender Tím Thơm',
    category: 'Hoa Tươi',
    price: 420000,
    image: 'https://images.unsplash.com/photo-1620661366618-92f3e77f332d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXZlbmRlciUyMGZsb3dlcnMlMjBmaWVsZHxlbnwxfHx8fDE3NjI5MjMwOTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 20,
    sku: 'FC-LV013',
    description: 'Bó hoa lavender thơm ngát, giúp thư giãn và trang trí không gian',
    rating: 4.9,
    reviews: 62
  },
  {
    id: '14',
    name: 'Hoa Cưới Sang Trọng',
    category: 'Hoa Cưới',
    price: 2500000,
    oldPrice: 3000000,
    discount: 17,
    image: 'https://images.unsplash.com/photo-1719499809556-070ec0dfda8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwZmxvd2VyJTIwYXJyYW5nZW1lbnR8ZW58MXx8fHwxNzYyOTIzMDk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 5,
    sku: 'FC-HC014',
    description: 'Bó hoa cưới cao cấp, thiết kế độc đáo và sang trọng',
    rating: 5.0,
    reviews: 34
  },
  {
    id: '15',
    name: 'Baby Trắng Tinh Tế',
    category: 'Hoa Tươi',
    price: 250000,
    image: 'https://images.unsplash.com/photo-1668750433759-d7858716f004?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwYnJlYXRoJTIwZmxvd2Vyc3xlbnwxfHx8fDE3NjI5MjMwOTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 70,
    sku: 'FC-BB015',
    description: 'Bó baby trắng đơn giản nhưng đầy tinh tế, phụ kiện hoàn hảo',
    rating: 4.6,
    reviews: 142
  },
  {
    id: '16',
    name: 'Hoa Thược Dược Đỏ',
    category: 'Hoa Sinh Nhật',
    price: 720000,
    oldPrice: 900000,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1695484645061-f7cd239161fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWhsaWElMjBmbG93ZXJzfGVufDF8fHx8MTc2MjkyMzA5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 18,
    sku: 'FC-TD016',
    description: 'Bó hoa thược dược đỏ rực rỡ, tượng trưng cho tình yêu nồng nàn',
    rating: 4.8,
    reviews: 56
  },
  {
    id: '17',
    name: 'Giỏ Hoa Chúc Mừng Mix',
    category: 'Hoa Khai Trương',
    price: 950000,
    oldPrice: 1200000,
    discount: 21,
    image: 'https://images.unsplash.com/photo-1701119897887-c98a85a54afe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG93ZXIlMjBzaG9wJTIwYm91cXVldHxlbnwxfHx8fDE3NjI2MjQxNDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 14,
    sku: 'FC-KT017',
    description: 'Giỏ hoa chúc mừng đa dạng, phù hợp mọi sự kiện quan trọng',
    rating: 4.9,
    reviews: 71
  },
  {
    id: '18',
    name: 'Lan Hồ Điệp Tím Quý Phái',
    category: 'Lan Hồ Điệp',
    price: 1350000,
    oldPrice: 1700000,
    discount: 21,
    image: 'https://images.unsplash.com/photo-1624998113087-37073f21bce1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmNoaWQlMjBmbG93ZXJzfGVufDF8fHx8MTc2MjU3ODEzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    stock: 8,
    sku: 'FC-LHD018',
    description: 'Chậu lan hồ điệp tím 6 cành, biểu tượng của sự quý phái và may mắn',
    rating: 5.0,
    reviews: 45
  }
];

export const orders: Order[] = [
  {
    id: 'ORD-001',
    customerId: 'C001',
    customerName: 'Nguyễn Thị Lan',
    date: '2025-11-09',
    total: 1550000,
    status: 'delivered',
    paymentMethod: 'COD',
    items: [
      { productId: '2', productName: 'Lan Hồ Điệp Trắng Cao Cấp', quantity: 1, price: 1200000 },
      { productId: '1', productName: 'Hoa Hồng Phấn Pastel', quantity: 1, price: 350000 }
    ],
    deliveryAddress: '123 Nguyễn Huệ, Q1, TP.HCM',
    deliveryTime: '2025-11-10 14:00'
  },
  {
    id: 'ORD-002',
    customerId: 'C002',
    customerName: 'Trần Văn Nam',
    date: '2025-11-08',
    total: 420000,
    status: 'processing',
    paymentMethod: 'Bank Transfer',
    items: [
      { productId: '3', productName: 'Bó Hoa Sinh Nhật Mix', quantity: 1, price: 420000 }
    ],
    deliveryAddress: '456 Lê Lợi, Hà Nội',
    deliveryTime: '2025-11-09 10:00'
  },
  {
    id: 'ORD-003',
    customerId: 'C003',
    customerName: 'Lê Thị Hương',
    date: '2025-11-07',
    total: 1600000,
    status: 'shipped',
    paymentMethod: 'E-Wallet',
    items: [
      { productId: '4', productName: 'Giỏ Hoa Khai Trương', quantity: 2, price: 800000 }
    ],
    deliveryAddress: '789 Trần Hưng Đạo, Q5, TP.HCM',
    deliveryTime: '2025-11-08 09:00'
  }
];

export const customers: Customer[] = [
  {
    id: 'C001',
    name: 'Nguyễn Thị Lan',
    email: 'lan.nguyen@email.com',
    phone: '0901234567',
    ordersCount: 5,
    joinedDate: '2024-06-15'
  },
  {
    id: 'C002',
    name: 'Trần Văn Nam',
    email: 'nam.tran@email.com',
    phone: '0912345678',
    ordersCount: 3,
    joinedDate: '2024-08-20'
  },
  {
    id: 'C003',
    name: 'Lê Thị Hương',
    email: 'huong.le@email.com',
    phone: '0923456789',
    ordersCount: 8,
    joinedDate: '2024-03-10'
  }
];

export const promotions: Promotion[] = [
  {
    id: 'P001',
    code: 'NEWUSER30',
    description: 'Giảm 30% cho khách hàng mới',
    discount: 30,
    expiryDate: '2025-12-31',
    status: 'active'
  },
  {
    id: 'P002',
    code: 'BIRTHDAY20',
    description: 'Giảm 20% cho hoa sinh nhật',
    discount: 20,
    expiryDate: '2025-11-30',
    status: 'active'
  }
];