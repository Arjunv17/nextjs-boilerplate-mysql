// src/services/user.ts
"use client";

import axios from "axios";
import { MasterUserCreationAttributes, RestaurantCreationAttributes } from "@/types/master";

export interface RegisterPayload extends MasterUserCreationAttributes, RestaurantCreationAttributes {
    restaurantName: string;
    ownerName: string;
    ownerEmail: string;
}

console.log("RUNNING IN:", typeof window === "undefined" ? "SERVER" : "BROWSER");

/**
 * Registers a new user along with restaurant
 * @param payload - Must include user and restaurant details
 */
export async function registerUserService(payload: RegisterPayload) {
    const {
        name,
        email,
        password,
        restaurantName,
        ownerName,
        ownerEmail,
    } = payload;

    // 1️⃣ Validation
    if (!name || !email || !password || !restaurantName || !ownerEmail || !ownerName) {
        throw new Error("All required fields must be provided");
    }

    console.log("Form data:", payload);

    try {
        // 2️⃣ API call
        const response = await axios.post("/api/auth/register", {
            name,
            email,
            password,
            restaurantName,
            ownerName,
            ownerEmail,
        });

        console.log("API response:", response.data);
        return response.data;
    } catch (error: any) {
        console.error("API call failed:", error.response?.data || error.message);
        throw error; // re-throw for frontend handling
    }
}
