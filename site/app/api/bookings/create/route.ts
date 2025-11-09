import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { bookings } from "../availability/route";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { counselorId, startTime, endTime } = body;

    if (!counselorId || !startTime || !endTime) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const start = new Date(startTime);
    const end = new Date(endTime);
    const now = new Date();

    // Validate time
    if (start < now) {
      return NextResponse.json(
        { error: "Cannot book past dates" },
        { status: 400 }
      );
    }

    if (end <= start) {
      return NextResponse.json(
        { error: "End time must be after start time" },
        { status: 400 }
      );
    }

    // Check for conflicts (double-booking prevention)
    const conflict = bookings.find((booking) => {
      if (booking.counselorId !== counselorId) return false;
      if (booking.status !== "confirmed") return false;

      const bookingStart = new Date(booking.startTime);
      const bookingEnd = new Date(booking.endTime);

      // Check if times overlap
      return (
        (start >= bookingStart && start < bookingEnd) ||
        (end > bookingStart && end <= bookingEnd) ||
        (start <= bookingStart && end >= bookingEnd)
      );
    });

    if (conflict) {
      return NextResponse.json(
        { error: "This time slot is already booked. Please select another time." },
        { status: 409 }
      );
    }

    // Create booking
    const booking = {
      id: `booking-${Date.now()}`,
      counselorId,
      userId: (session.user as any).id || session.user.email || "unknown",
      startTime: start.toISOString(),
      endTime: end.toISOString(),
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    bookings.push(booking);

    // In production, save to database here with transaction
    // await db.transaction(async (tx) => {
    //   await tx.bookings.create(booking);
    // });

    return NextResponse.json(
      {
        message: "Booking created successfully",
        booking,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error creating booking:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create booking" },
      { status: 500 }
    );
  }
}

