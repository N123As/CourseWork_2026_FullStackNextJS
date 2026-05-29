import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { RowDataPacket } from "mysql2";

export type SessionUser = {
  id: number;
  name: string;
  email: string;
  role: "student" | "admin";
};

export async function getSessionUser() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("user_id")?.value;

  if (!userId) {
    return null;
  }

  const [rows] = await db.query<RowDataPacket[]>(
    `
    SELECT id, name, email, role
    FROM users
    WHERE id = ?
    LIMIT 1
    `,
    [Number(userId)]
  );

  if (!rows[0]) {
    return null;
  }

  return rows[0] as SessionUser;
}

export async function requireUser() {
  const user = await getSessionUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function requireAdmin() {
  const user = await requireUser();

  if (user.role !== "admin") {
    redirect("/dashboard");
  }

  return user;
}