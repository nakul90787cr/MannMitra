import { NextResponse } from "next/server";
import { createUser } from "@/lib/users";

export async function POST(request: Request) {
	try {
		const body = await request.json();
		const { name, username, email, password } = body;

		if (!name || !username || !email || !password) {
			return NextResponse.json(
				{ error: "All fields are required" },
				{ status: 400 }
			);
		}

		const user = await createUser(name, username, email, password);
		return NextResponse.json(
			{ message: "User created successfully", userId: user.id },
			{ status: 201 }
		);
	} catch (error: any) {
		return NextResponse.json(
			{ error: error.message || "Failed to create user" },
			{ status: 400 }
		);
	}
}

