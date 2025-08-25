"use server";

import { clientPromise } from "../../../lib/dbConnect";
import bcrypt from "bcryptjs";

export const loginUser = async (payload) => {
  try {
    const { email, password } = payload;

    if (!email || !password) {
      throw new Error("Must fill up all field");
    }

    const client = await clientPromise;
    const db = client.db("nextShop");

    const user = await db.collection("users").findOne({ email });
    if (!user) {
      throw new Error("Email is not found");
    }

    // Password check
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error("Wrong password Man");
    }

    // Login সফল
    return {
      success: true,
      message: "Login successfull",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
};
