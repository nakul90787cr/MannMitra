import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function PortalPage() {
	const session = await getServerSession(authOptions);
	if (!session) {
		redirect("/login");
	}

	return (
		<div className="min-h-screen p-6">
			<h1 className="text-2xl font-semibold">Welcome, {session.user?.name ?? "User"}</h1>
			<p className="opacity-80 mt-2">This is your private portal.</p>
		</div>
	);
}


