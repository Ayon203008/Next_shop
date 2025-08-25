import { clientPromise } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import Image from "next/image";

export default async function ProductDetails({ params }) {
  const client = await clientPromise;
  const db = client.db("nextShop");

  const product = await db.collection("products").findOne({
    _id: new ObjectId(params.id),
  });

  if (!product) {
    return (
      <div className="text-center text-red-500 mt-20 text-2xl font-bold">
        ❌ Product Not Found
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-xl rounded-2xl overflow-hidden max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 p-8">
        
        {/* Left Column: Product Image */}
        <div className="relative w-full h-80 md:h-auto">
          <Image
            src={product.image}
            alt={product.name}
            width={400}
            height={400}
            className="object-cover w-full h-full rounded-xl"
          />
        </div>

        {/* Right Column: Product Info */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-3 text-gray-900 ml-10">
              {product.name}
            </h1>
            <p className="text-blue-600 mt-6 font-semibold mb-3">
              Category: {product.category}
            </p>

            <p className="text-gray-700 mb-5">{product.description}</p>

            <div className="flex flex-col gap-2 mb-6">
              <span className="text-2xl font-bold text-green-600">
                💲 {product.price}
              </span>
              <span
                className={`text-lg font-medium ${
                  product.stock > 0 ? "text-green-500" : "text-red-500"
                }`}
              >
                {product.stock > 0
                  ? `In Stock: ${product.stock}`
                  : "Out of Stock"}
              </span>
              <span className="text-gray-400 text-sm">
                🆔 {product._id.toString()}
              </span>
            </div>
          </div>

          <button
            className={`w-full font-semibold py-3 px-6 rounded-xl transition-colors duration-300 shadow-md ${
              product.stock > 0
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-400 cursor-not-allowed text-gray-700"
            }`}
            disabled={product.stock === 0}
          >
            {product.stock > 0 ? "🛒 Add to Cart" : "🚫 Out of Stock"}
          </button>
        </div>
      </div>
    </div>
  );
}
