import React from "react";
import { clientPromise } from "@/lib/dbConnect"; // named import ব্যবহার করছো
import Image from "next/image";
import Link from "next/link";

export default async function HomeProducts() {
  // ---------------- Fetch Data from MongoDB ----------------
  const client = await clientPromise;
  const db = client.db("nextShop");
  const products = await db.collection("products").find({}).limit(6).toArray();

  return (
    <div className="p-8">
      <h2 className="text-6xl text-center mt-10 font-bold mb-20">Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {products.map((product) => (
        
        <div className="card bg-gray-600 text-gray-100 w-96 shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-xl overflow-hidden">
  <figure className="relative w-full h-56">
    <Image
      src={product.image}
      alt={product.name}
      fill
      className="object-cover transition-transform duration-300 group-hover:scale-105"
    />
  </figure>

  <div className="card-body p-5">
    {/* Category Badge */}
    <h2 className="card-title text-sm text-blue-400 font-semibold mb-1">
      {product.category}
    </h2>

    {/* Product Name */}
    <p className="text-lg font-bold mb-2">{product.name}</p>

    {/* Stock */}
    <p
      className={`text-sm mb-2 ${
        product.stock > 0 ? "text-green-400" : "text-red-400"
      }`}
    >
      Stock: {product.stock > 0 ? product.stock : "Out of Stock"}
    </p>

    {/* Description */}
    <p className="text-gray-300 text-sm mb-4 line-clamp-3">
      {product.description}
    </p>

    {/* Buy Button */}
    <div className="card-actions justify-end">
        <Link href={`/products/${product._id}`}>
      <button className="btn btn-primary bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-5 rounded-lg transition-colors duration-300">
       View Details
      </button>
        </Link>
    </div>
  </div>
</div>

        ))}
      </div>
    </div>
  );
}
