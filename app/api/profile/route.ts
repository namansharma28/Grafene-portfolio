import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import clientPromise from "@/lib/mongodb";

const DB_NAME = process.env.MONGODB_DB || "gravitas";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const email = session.user.email.toLowerCase().trim();
    const client = await clientPromise;
    const db = client.db(DB_NAME);

    const user = await db.collection("users").findOne(
      { email },
      {
        projection: {
          name: 1,
          email: 1,
          image: 1,
          bio: 1,
          location: 1,
          website: 1,
          role: 1,
          emailVerified: 1,
          createdAt: 1,
          password: 1,
        },
      }
    );

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const [accounts, teams] = await Promise.all([
      db
        .collection("accounts")
        .find({ userId: user._id }, { projection: { provider: 1 } })
        .toArray(),
      db
        .collection("teams")
        .find(
          { "members.email": email },
          { projection: { name: 1, description: 1, members: 1, createdAt: 1 } }
        )
        .sort({ createdAt: -1 })
        .limit(6)
        .toArray(),
    ]);

    return NextResponse.json({
      profile: {
        id: user._id.toString(),
        name: user.name || session.user.name || "",
        email: user.email,
        image: user.image || session.user.image || null,
        bio: user.bio || "",
        location: user.location || "",
        website: user.website || "",
        role: user.role || "user",
        emailVerified: Boolean(user.emailVerified),
        hasPassword: Boolean(user.password),
        providers: accounts.map((a) => a.provider as string),
        createdAt: user.createdAt ? new Date(user.createdAt).toISOString() : null,
      },
      teams: teams.map((team) => ({
        id: team._id.toString(),
        name: team.name || "Untitled Workspace",
        description: team.description || "",
        memberCount: Array.isArray(team.members) ? team.members.length : 0,
      })),
    });
  } catch (error) {
    console.error("GET /api/profile error:", error);
    return NextResponse.json({ error: "Failed to load profile" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim().slice(0, 80) : "";
    const bio = typeof body.bio === "string" ? body.bio.trim().slice(0, 280) : "";
    const location = typeof body.location === "string" ? body.location.trim().slice(0, 80) : "";
    const website = typeof body.website === "string" ? body.website.trim().slice(0, 160) : "";

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const email = session.user.email.toLowerCase().trim();
    const client = await clientPromise;
    const db = client.db(DB_NAME);

    await db.collection("users").updateOne(
      { email },
      {
        $set: {
          name,
          bio,
          location,
          website,
          updatedAt: new Date(),
        },
      }
    );

    return NextResponse.json({
      message: "Profile updated",
      profile: { name, bio, location, website },
    });
  } catch (error) {
    console.error("PATCH /api/profile error:", error);
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
  }
}
