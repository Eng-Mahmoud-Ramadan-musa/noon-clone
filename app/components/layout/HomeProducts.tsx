"use client";

import Image from "next/image";
import Carousel from "../ui/carousel";
import Link from "next/link";
import { RestApi } from "@/app/api/reset-Api";
import { useEffect, useState } from "react";

// Define interfaces
interface IProduct {
  _id: string;
  title: string;
  images: {
    secure_url: string;
  }[];
}

interface ICategory {
  _id: string;
  categoryName: string;
  products: IProduct[];
}

export default function HomeProducts() {
  const restApi = RestApi();
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getCategories = async () => {
    try {
      setLoading(true);
      const res = await restApi.public.getCategoryProducts();
      console.log(res);
      
      setCategories(res);
    } catch (err: any) {
      console.error("Error loading categories:", err);
      setError("فشل تحميل التصنيفات.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className="space-y-8">
      {(categories ?? [])
      .map((category) => (
        <div key={category._id} className="flex flex-col gap-4 border border-black rounded-lg">
          <div className="flex justify-between items-center w-full px-2">
            <h2 className="text-lg font-semibold text-black">{category.categoryName}</h2>
            <Link
              href={`/category/${category._id}`}
              className="text-yellow-400 hover:underline font-bold hover:text-[#fce820]"
            >
              View All
            </Link>
          </div>

          <Carousel autoSlideInterval={4000} slidesToShow={1}>
            {category.products.map((pro) => (
              <div key={pro._id} className="h-40">
                <Image
                  src={pro.images[0]?.secure_url || "/fallback.jpg"}
                  alt={pro.title}
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </Carousel>
        </div>
      ))}
    </div>
  );
}
