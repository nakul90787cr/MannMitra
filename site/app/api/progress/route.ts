import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { getUserProgress } from "@/lib/database";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const days = searchParams.get("days") ? parseInt(searchParams.get("days")!) : 30;

    const progress = await getUserProgress(session.user.email, days);
    
    // Aggregate by activity type
    const summary = progress.reduce((acc, p) => {
      if (!acc[p.activityType]) {
        acc[p.activityType] = 0;
      }
      acc[p.activityType] += p.count;
      return acc;
    }, {} as Record<string, number>);

    return NextResponse.json({ progress, summary });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
