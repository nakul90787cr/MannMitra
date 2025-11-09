import { NextRequest, NextResponse } from "next/server";
import { getProducts } from "@/lib/database";

export async function GET(request: NextRequest) {
  try {
    const products = await getProducts();
    return NextResponse.json({ products });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
