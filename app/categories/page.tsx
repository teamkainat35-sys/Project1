"use client"

import Link from "next/link";
import { useEffect, useState } from "react";

interface Category {
    id: string;
    name: string;
    slug: string;
}



export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);


    async function getCategories(): Promise<Category[]> {
        try {
            const baseUrl =
                process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

            const res = await fetch(`${baseUrl}/api/categories`, {
                cache: "no-store",
            });

            if (!res.ok) throw new Error("Failed to fetch categories");

            const data = await res.json();
            setCategories(data.categories || []);
            return data || [];
        } catch (error) {
            console.error("Error fetching categories:", error);
            return [];
        }
    }
    console.log(categories);
    

    useEffect(() => {
        getCategories();
    }, []);

    return (
        <main className="max-w-4xl mx-auto px-4 py-40">
            <h1 className="text-3xl font-bold mb-8">Categories</h1>

            {categories.length === 0 ? (
                <p className="text-white">No categories found.</p>
            ) : (
                <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {categories.map((cat) => (
                        <li key={cat.id}>
                            <Link
                                href={`/categories/${cat.id}`}
                                className="block p-5 rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all duration-200"
                            >
                                <span className="text-lg font-medium text-white">
                                    {cat.name}
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}