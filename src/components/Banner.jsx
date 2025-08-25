import Image from "next/image";

export default function Banner() {
  return (
    <section className="relative w-full h-screen">
      {/* Background Image */}
      <Image
        src="https://i.ibb.co.com/7d6SwyDN/shoping-banner-min.jpg"
        alt="Hero Background"
        fill
        className="object-cover"
        priority
      />

      {/* Overlay: Gradient + Text */}
      <div className="absolute inset-0 bg-black/20 flex flex-col justify-center px-8 md:px-16 text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Discover the Best Products
        </h1>
        <p className="text-md md:text-lg mb-6 max-w-lg">
          Shop premium quality products at unbeatable prices. Fast delivery and easy returns.
        </p>
        <div className="flex gap-4">
          <a
            href="/products"
            className="px-6 py-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition"
          >
            Shop Now
          </a>
          <a
            href="/login"
            className="px-6 py-3 border border-white rounded-lg hover:bg-white hover:text-black transition"
          >
            Login
          </a>
        </div>
      </div>
    </section>
  );
}
