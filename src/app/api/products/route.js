import { clientPromise } from "@/lib/dbConnect";

export async function POST(req) {
  try {
    const body = await req.json(); // get data from frontend

    // Validation
    const { name, price, image, description, category, stock } = body;
    if (!name || !price || !image || !description || !category || !stock) {
      return new Response(JSON.stringify({ error: "All fields are required!" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const client = await clientPromise;
    const db = client.db("nextShop");

    const result = await db.collection("products").insertOne({
      name,
      price: parseFloat(price),
      image,
      description,
      category,
      stock: parseInt(stock),
      createdAt: new Date(),
    });

    return new Response(JSON.stringify({ message: "Product added!", id: result.insertedId }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: "Failed to add product" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
