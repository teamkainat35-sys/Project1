// app/categories/[id]/page.tsx

"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";

interface Product {
  _id: string;
  title: string;
  price: number;
  images: string[];
  discount?: string;
  oldPrice?: number;
}

interface Category {
  id: string;
  name: string;
  slug: string;
}

export default function CategoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params); // ✅ unwrap Promise with use() in client components

  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const catRes = await fetch("/api/categories");
        const catData = await catRes.json();
        const found = catData.categories.find(
          (c: Category) => c.id === id
        );
        setCategory(found || null);

        const prodRes = await fetch(
          `/api/categories/product?categoryId=${id}`
        );
        const prodData = await prodRes.json();
        setProducts(prodData.products || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-40">
        <p className="text-white text-center">Loading...</p>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-40">
      <h1 className="text-3xl font-bold text-white mb-8">
        {category ? category.name : "Category"}
      </h1>

      {products.length === 0 ? (
        <p className="text-gray-400">No products found in this category.</p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <li key={product._id}>
              <Link href={`/product/${product._id}`}>
                <div className="border border-gray-700 rounded-xl overflow-hidden hover:border-blue-500 hover:shadow-lg transition-all duration-200 bg-gray-900">
                  {product.images?.[0] && (
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-4">
                    <h2 className="text-white font-medium text-sm mb-2 line-clamp-2">
                      {product.title}
                    </h2>
                    <div className="flex items-center gap-2">
                      <span className="text-blue-400 font-bold">
                        ${product.price}
                      </span>
                      {product.oldPrice && (
                        <span className="text-gray-500 line-through text-sm">
                          ${product.oldPrice}
                        </span>
                      )}
                    </div>
                    {product.discount && (
                      <span className="text-green-400 text-xs mt-1 block">
                        {product.discount} OFF
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}