"use server";

import { clientPromise } from "../../../lib/dbConnect"; // MongoDB connection
import bcrypt from "bcryptjs";

export const registerUser = async (payload) => {
  try {
    const { name, email, password } = payload;

    // ১️⃣ Input Validate করা
    if (!name || !email || !password) {
      throw new Error("every feild must be fill up");
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      throw new Error("Wrong email");
    }

    // ২️⃣ Password Hash করা
    const hashedPassword = await bcrypt.hash(password, 10);

    // ৩️⃣ Database এর সাথে কানেক্ট করা
    const client = await clientPromise;
    const db = client.db("nextShop"); // তোমার DB নাম

    // ৪️⃣ Already Registered User চেক করা
    const existingUser = await db.collection("users").findOne({ email });
    if (existingUser) {
      throw new Error("Email is already used");
    }

    // ৫️⃣ নতুন User Insert করা
    const newUser = await db.collection("users").insertOne({
      name,
      email,
      password: hashedPassword,
      createdAt: new Date(),
    });

    // ৬️⃣ Success Response Return করা
    return {
      success: true,
      message: "Registration successfull",
      userId: newUser.insertedId,
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
};
