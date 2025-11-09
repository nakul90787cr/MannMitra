import { NextResponse } from "next/server";
import { initDatabase, seedProducts } from "@/lib/db-postgres";

export async function GET() {
  try {
    // Initialize database tables
    const initResult = await initDatabase();
    if (!initResult.success) {
      return NextResponse.json(
        { error: "Failed to initialize database", details: initResult.error },
        { status: 500 }
      );
    }

    // Seed products
    const seedResult = await seedProducts();
    if (!seedResult.success) {
      return NextResponse.json(
        { error: "Failed to seed products", details: seedResult.error },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Database initialized and products seeded successfully!",
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Setup failed", details: error.message },
      { status: 500 }
    );
  }
}
