import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

// Shared bookings storage - in production, use a database
// This is a simple in-memory store for demo purposes
let bookings: Array<{
  id: string;
  counselorId: number;
  userId: string;
  startTime: string;
  endTime: string;
  status: string;
  createdAt: string;
}> = [
  {
    id: "1",
    counselorId: 1,
    userId: "user-1",
    startTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Tomorrow
    endTime: new Date(Date.now() + 24 * 60 * 60 * 1000 + 60 * 60 * 1000).toISOString(),
    status: "confirmed",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    counselorId: 1,
    userId: "user-2",
    startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // Day after tomorrow
    endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000).toISOString(),
    status: "confirmed",
    createdAt: new Date().toISOString(),
  },
];

// Export for use in create route
export { bookings };

// Generate available time slots
function generateAvailableSlots(counselorId?: number, daysAhead: number = 14) {
  const slots: string[] = [];
  const now = new Date();
  const startHour = 9; // 9 AM
  const endHour = 17; // 5 PM
  const slotDuration = 60; // 60 minutes

  // Get booked times for this counselor (only confirmed bookings)
  const bookedTimes = bookings
    .filter((b) => b.status === "confirmed")
    .filter((b) => !counselorId || b.counselorId === counselorId)
    .map((b) => new Date(b.startTime).getTime());

  // Generate slots for the next N days
  for (let day = 0; day < daysAhead; day++) {
    const date = new Date(now);
    date.setDate(date.getDate() + day);
    date.setHours(0, 0, 0, 0);

    // Skip weekends
    if (date.getDay() === 0 || date.getDay() === 6) continue;

    for (let hour = startHour; hour < endHour; hour++) {
      const slot = new Date(date);
      slot.setHours(hour, 0, 0, 0);
      const slotTime = slot.getTime();

      // Check if this slot is booked
      const isBooked = bookedTimes.some(
        (bookedTime) => Math.abs(bookedTime - slotTime) < 60 * 60 * 1000
      );

      // Only add future slots that aren't booked
      if (slotTime > now.getTime() && !isBooked) {
        slots.push(slot.toISOString());
      }
    }
  }

  return slots;
}

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const counselorId = searchParams.get("counselorId");

    const availableSlots = generateAvailableSlots(
      counselorId ? parseInt(counselorId) : undefined
    );

    // Get bookings for the counselor (only confirmed bookings)
    const counselorBookings = bookings
      .filter((b) => b.status === "confirmed")
      .filter((b) => !counselorId || b.counselorId === parseInt(counselorId));

    return NextResponse.json({
      availableSlots,
      bookings: counselorBookings,
    });
  } catch (error: any) {
    console.error("Error fetching availability:", error);
    return NextResponse.json(
      { error: "Failed to fetch availability" },
      { status: 500 }
    );
  }
}

