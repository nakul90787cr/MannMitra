import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { getUserRewards, getTotalRewardPoints } from "@/lib/database";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const rewards = await getUserRewards(session.user.email);
    const totalPoints = await getTotalRewardPoints(session.user.email);

    return NextResponse.json({ rewards, totalPoints });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
