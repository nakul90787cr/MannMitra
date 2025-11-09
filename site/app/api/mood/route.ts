import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { createMoodEntry, getMoodEntries, trackActivity, addRewardPoints } from "@/lib/database";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const days = searchParams.get("days") ? parseInt(searchParams.get("days")!) : undefined;

    const entries = await getMoodEntries(session.user.email, days);
    return NextResponse.json({ entries });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { mood, note, activities } = body;

    if (mood === undefined || mood < 1 || mood > 10) {
      return NextResponse.json({ error: "Mood must be between 1 and 10" }, { status: 400 });
    }

    const entry = await createMoodEntry({
      userId: session.user.email,
      mood,
      note,
      activities,
    });

    // Track activity and reward points
    await trackActivity(session.user.email, "mood");
    await addRewardPoints(session.user.email, 5, "Mood tracked");

    return NextResponse.json({ entry }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
