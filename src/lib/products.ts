export type Product = {
  id: number | string;
  name: string;
  price: number;
  image: string;
  description: string;
  category?: string;
  images?: string[];
};

export const products: Product[] = [
  {
    id: 1,
    name: "Glazed Doughnut - Box of 3",
    price: 5000.0,
    image: "/1.jpeg",
    images: ["/1.jpeg", "/2.jpeg"],
    description: "Classic chocolate glazed doughnut",
    category: "glazed"
  },
  {
    id: 2321,
    name: "Ria Special Doughnut - Box of 1",
    price: 1000.0,
    image: "/1.jpeg",
    images: ["/1.jpeg", "/2.jpeg"],
    description: "Classic chocolate glazed doughnut",
    category: "glazed"
  },
  {
    id: 1.2,
    name: "Glazed Doughnut - Box of 6",
    price: 10000.0,
    image: "/1.jpeg",
    images: ["/1.jpeg", "/6.jpeg"],
    description: "Classic chocolate glazed doughnut",
    category: "glazed"
  },
  {
    id: 1.3,
    name: "Glazed Doughnut - Box of 8",
    price: 13000.0,
    image: "/1.jpeg",
    images: ["/1.jpeg", "/5.jpeg"],
    description: "Classic chocolate glazed doughnut",
    category: "glazed"
  },
  {
    id: 1.4,
    name: "Glazed Doughnut - Box of 12",
    price: 20000.0,
    image: "/1.jpeg",
    images: ["/1.jpeg", "/3.jpeg"],
    description: "Classic chocolate glazed doughnut",
    category: "glazed"
  },
  {
    id: 8.12,
    name: "Chocolate Filled Doughnut - Box of 3",
    price: 3500.0,
    image: "/chocolate-filled-1.jpg",
    images: ["/chocolate-filled-1.jpg", "/chocolate-filled-2.jpg"],
    description: "Rich chocolate filled doughnut",
    category: "chocolate"
  },
  {
    id: 8.13,
    name: "Chocolate Filled Doughnut - Box of 6",
    price: 7000.0,
    image: "/chocolate-filled-1.jpg",
    images: ["/chocolate-filled-1.jpg", "/chocolate-filled-2.jpg"],
    description: "Rich chocolate filled doughnut",
    category: "chocolate"
  },
  {
    id: 8.14,
    name: "Chocolate Filled Doughnut - Box of 8",
    price: 9400.0,
    image: "/chocolate-filled-1.jpg",
    images: ["/chocolate-filled-1.jpg", "/chocolate-filled-2.jpg"],
    description: "Rich chocolate filled doughnut",
    category: "chocolate"
  },
  {
    id: 8.15,
    name: "Chocolate Filled Doughnut - Box of 12",
    price: 14000.0,
    image: "/chocolate-filled-1.jpg",
    images: ["/chocolate-filled-1.jpg", "/chocolate-filled-2.jpg"],
    description: "Rich chocolate filled doughnut",
    category: "chocolate"
  },
  {
    id: 4.1,
    name: "Milk Coated & Filled Doughnut - Box of 3",
    price: 4500.0,
    image: "/milk.jpeg",
    images: ["/milk.jpeg", "/milk6.jpeg"],
    description: "Creamy milk coated and filled doughnut",
    category: "milk"
  },
  {
    id: 4.2,
    name: "Milk Coated & Filled Doughnut - Box of 6",
    price: 9600.0,
    image: "/milk6.jpeg",
    images: ["/milk6.jpeg", "/milk8.jpeg"],
    description: "Creamy milk coated and filled doughnut",
    category: "milk"
  },
  {
    id: 4.3,
    name: "Milk Coated & Filled Doughnut - Box of 8",
    price: 12500.0,
    image: "/milk8.jpeg",
    images: ["/milk8.jpeg", "/milk-filled.jpg"],
    description: "Creamy milk coated and filled doughnut",
    category: "milk"
  },
  {
    id: 4.4,
    name: "Milk Coated & Filled Doughnut - Box of 12",
    price: 18000.0,
    image: "/milk-filled.jpg",
    images: ["/milk-filled.jpg", "/milk.jpeg"],
    description: "Creamy milk coated and filled doughnut",
    category: "milk"
  },
  {
    id: 43.1,
    name: "Jam Filled Doughnut - Box of 3",
    price: 3500.0,
    image: "/jam-filled-1.jpg",
    images: ["/jam-filled-1.jpg", "/jam-filled-2.jpg"],
    description: "Sweet jam filled doughnut",
    category: "jam"
  },
  {
    id: 43.2,
    name: "Jam Filled Doughnut - Box of 6",
    price: 7000.0,
    image: "/jam-filled-1.jpg",
    images: ["/jam-filled-1.jpg", "/jam-filled-2.jpg"],
    description: "Sweet jam filled doughnut",
    category: "jam"
  },
  {
    id: 43.3,
    name: "Jam Filled Doughnut - Box of 8",
    price: 9400.0,
    image: "/jam-filled-1.jpg",
    images: ["/jam-filled-1.jpg", "/jam-filled-2.jpg"],
    description: "Sweet jam filled doughnut",
    category: "jam"
  },
  {
    id: 43.4,
    name: "Jam Filled Doughnut - Box of 12",
    price: 14000.0,
    image: "/jam-filled-1.jpg",
    images: ["/jam-filled-1.jpg", "/jam-filled-2.jpg"],
    description: "Sweet jam filled doughnut",
    category: "jam"
  },
  {
    id: 24.1,
    name: "Plain Doughnut - Box of 3",
    price: 3000.0,
    image: "/plain.jpg",
    images: ["/plain.jpg", "/plain2.jpg"],
    description: "Ordinary plain doughnut without any topping, filling or glaze. Just doughnut as it is.",
    category: "plain"
  },
  {
    id: 24.2,
    name: "Plain Doughnut - Box of 6",
    price: 6000.0,
    image: "/plain2.jpg",
    images: ["/plain2.jpg", "/plain.jpg"],
    description: "Ordinary plain doughnut without any topping, filling or glaze. Just doughnut as it is.",
    category: "plain"
  },
  {
    id: 24.3,
    name: "Plain Doughnut - Box of 8",
    price: 8400.0,
    image: "/plain.jpg",
    images: ["/plain.jpg", "/plain2.jpg"],
    description: "Ordinary plain doughnut without any topping, filling or glaze. Just doughnut as it is.",
    category: "plain"
  },
  {
    id: 24.4,
    name: "Plain Doughnut - Box of 12",
    price: 12000.0,
    image: "/plain.jpg",
    images: ["/plain.jpg", "/plain2.jpg"],
    description: "Ordinary plain doughnut without any topping, filling or glaze. Just doughnut as it is.",
    category: "plain"
  },
];

export const categories = [
  { id: "all", name: "All Products", icon: "🍩" },
  { id: "glazed", name: "Glazed", icon: "✨" },
  { id: "chocolate", name: "Chocolate", icon: "🍫" },
  { id: "milk", name: "Milk", icon: "🥛" },
  { id: "jam", name: "Jam", icon: "🍓" },
  { id: "plain", name: "Plain", icon: "🟤" },
];

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
  }).format(price);
};