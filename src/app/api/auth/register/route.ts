import { NextRequest, NextResponse } from "next/server";
import db from "@/databases/current";
import { createTenantDatabase } from "@/databases/connections";
import bcrypt from "bcryptjs";
import { generateSubdomain } from "@/lib/slugify";

export async function POST(req: NextRequest) {
    try {
        const {
            name,
            email,
            password,
            restaurantName,
            ownerName,
            ownerEmail
        } = await req.json();

        // 1️⃣ Validation
        if (!name || !email || !password || !restaurantName || !ownerName || !ownerEmail) {
            return NextResponse.json(
                { message: "All required fields must be provided" },
                { status: 400 }
            );
        }

        // 2️⃣ Check existing user
        const existingUser = await db.User.findOne({ where: { email } });
        if (existingUser) {
            return NextResponse.json({ message: "User already exists" }, { status: 409 });
        }

        // 3️⃣ Generate subdomain
        const subdomain = generateSubdomain(restaurantName);

        // 4️⃣ Check subdomain uniqueness
        const existingRestaurant = await db.Restaurant.findOne({ where: { subdomain } });
        if (existingRestaurant) {
            return NextResponse.json({ message: "Subdomain already in use" }, { status: 409 });
        }

        // 5️⃣ Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 6️⃣ Create Restaurant first
        const restaurant = await db.Restaurant.create({
            name: restaurantName,
            subdomain,
            ownerName,
            ownerEmail
        });

        // 7️⃣ Create User with restaurantId
        const user = await db.User.create({
            name,
            email,
            password: hashedPassword,
            role: "owner",
            isActive: true,
            restaurantId: restaurant.id
        });
        
        // 9️⃣ Create Tenant DB + Tables
        await createTenantDatabase(subdomain);
        // Convert to plain objects to get full data including id
        const restaurantData = restaurant.get({ plain: true });
        const userData = user.get({ plain: true });

        return NextResponse.json({
            message: "Registration successful",
            data: {
                user: userData,
                restaurant: restaurantData
            }
        }, { status: 201 });
    } catch (error) {
        console.error("Registration error:", error);
        return NextResponse.json({ message: "Server error" }, { status: 500 });
    }
}
