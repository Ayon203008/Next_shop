

import { MongoClient, ServerApiVersion } from "mongodb";

const uri = "mongodb+srv://nextShop:B2qYkML6FnZlTUyZ@cluster0.gdkg7rw.mongodb.net/?retryWrites=true&w=majority";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

let clientPromise;

if (!global._mongoClientPromise) {
  clientPromise = client.connect();
  global._mongoClientPromise = clientPromise;
} else {
  clientPromise = global._mongoClientPromise;
}

export { clientPromise }; // ✅ named export
