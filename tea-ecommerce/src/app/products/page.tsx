import React from 'react';
import ProductsSplitView from '@/components/ProductsSplitView';
import { mockProducts } from '@/lib/mockProducts';

export const metadata = {
  title: "Shop All Products | Manjia Tea",
  description: "Browse our extensive collection of premium teas and coffees.",
};

export default function ProductsPage() {
  return (
    <main>
      <ProductsSplitView products={mockProducts} />
    </main>
  );
}
