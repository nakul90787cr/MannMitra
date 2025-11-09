import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { createJournalEntry, getJournalEntries, trackActivity, addRewardPoints } from "@/lib/database";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const entries = await getJournalEntries(session.user.email);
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
    const { title, content, mood, tags } = body;

    if (!title || !content) {
      return NextResponse.json({ error: "Title and content are required" }, { status: 400 });
    }

    const entry = await createJournalEntry({
      userId: session.user.email,
      title,
      content,
      mood,
      tags,
    });

    // Track activity and reward points
    await trackActivity(session.user.email, "journal");
    await addRewardPoints(session.user.email, 10, "Journal entry created");

    return NextResponse.json({ entry }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
