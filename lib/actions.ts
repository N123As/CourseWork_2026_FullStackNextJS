"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { analyzeMoodNote } from "@/lib/signal-detector";
//import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { requireUser } from "@/lib/session";



function getNumberValue(formData: FormData, key: string) {
  const value = Number(formData.get(key));

  if (Number.isNaN(value)) {
    return 0;
  }

  return value;
}

function getTextValue(formData: FormData, key: string) {
  const value = formData.get(key);

  if (typeof value !== "string") {
    return "";
  }

  return value.trim();
}

function validateEntryValues(
  moodLevel: number,
  stressLevel: number,
  energyLevel: number
) {
  if (moodLevel < 1 || moodLevel > 10) {
    throw new Error("Рівень настрою має бути від 1 до 10.");
  }

  if (stressLevel < 1 || stressLevel > 10) {
    throw new Error("Рівень стресу має бути від 1 до 10.");
  }

  if (energyLevel < 1 || energyLevel > 10) {
    throw new Error("Рівень енергії має бути від 1 до 10.");
  }
}

export async function createMoodEntry(formData: FormData) {
  const moodLevel = getNumberValue(formData, "mood_level");
  const stressLevel = getNumberValue(formData, "stress_level");
  const energyLevel = getNumberValue(formData, "energy_level");
  const note = getTextValue(formData, "note");

  validateEntryValues(moodLevel, stressLevel, energyLevel);

  const analysis = analyzeMoodNote(note);

  const user = await requireUser();
  const userId = user.id;

  await db.query(
    `
    INSERT INTO mood_entries
    (
      user_id,
      mood_level,
      stress_level,
      energy_level,
      note,
      detected_signal,
      detected_keywords,
      recommendation
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      userId,
      moodLevel,
      stressLevel,
      energyLevel,
      note,
      analysis.signal,
      analysis.keywords.join(", "),
      analysis.recommendation,
    ]
  );

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/entries");

  redirect("/dashboard/entries");
}

export async function updateMoodEntry(id: number, formData: FormData) {
  const moodLevel = getNumberValue(formData, "mood_level");
  const stressLevel = getNumberValue(formData, "stress_level");
  const energyLevel = getNumberValue(formData, "energy_level");
  const note = getTextValue(formData, "note");

  validateEntryValues(moodLevel, stressLevel, energyLevel);

  const analysis = analyzeMoodNote(note);
  const user = await requireUser();

  await db.query(
    `
    UPDATE mood_entries
    SET 
      mood_level = ?,
      stress_level = ?,
      energy_level = ?,
      note = ?,
      detected_signal = ?,
      detected_keywords = ?,
      recommendation = ?
    WHERE id = ? AND user_id = ?
    `,
    [
      moodLevel,
      stressLevel,
      energyLevel,
      note,
      analysis.signal,
      analysis.keywords.join(", "),
      analysis.recommendation,
      id,
      user.id,
    ]
  );

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/entries");
  revalidatePath(`/dashboard/entries/${id}/edit`);

  redirect("/dashboard/entries");
}

export async function deleteMoodEntry(formData: FormData) {
  const id = Number(formData.get("id"));

  if (Number.isNaN(id)) {
    throw new Error("Некоректний ідентифікатор запису.");
  }
    const user = await requireUser();
  await db.query("DELETE FROM mood_entries WHERE id = ? AND user_id = ?", [
    id,
    user.id,
  ]);

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/entries");
}

export async function createTask(formData: FormData) {
  const title = getTextValue(formData, "title");
  const description = getTextValue(formData, "description");
  const priority = getTextValue(formData, "priority");

  if (!title) {
    throw new Error("Назва завдання є обов'язковою.");
  }

  if (!["low", "medium", "high"].includes(priority)) {
    throw new Error("Некоректний пріоритет завдання.");
  }

  const user = await requireUser();
  const userId = user.id;

  await db.query(
    `
    INSERT INTO tasks
    (
      user_id,
      title,
      description,
      priority,
      is_completed
    )
    VALUES (?, ?, ?, ?, false)
    `,
    [userId, title, description, priority]
  );

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/tasks");

  redirect("/dashboard/tasks");
}

export async function updateTask(id: number, formData: FormData) {
  const title = getTextValue(formData, "title");
  const description = getTextValue(formData, "description");
  const priority = getTextValue(formData, "priority");

  if (!title) {
    throw new Error("Назва завдання є обов'язковою.");
  }

  if (!["low", "medium", "high"].includes(priority)) {
    throw new Error("Некоректний пріоритет завдання.");
  }
  const user = await requireUser();
  await db.query(
    `
    UPDATE tasks
    SET 
      title = ?,
      description = ?,
      priority = ?
    WHERE id = ? AND user_id = ?
    `,
    [title, description, priority, id, user.id]
  );

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/tasks");
  revalidatePath(`/dashboard/tasks/${id}/edit`);

  redirect("/dashboard/tasks");
}

export async function deleteTask(formData: FormData) {
  const id = Number(formData.get("id"));

  if (Number.isNaN(id)) {
    throw new Error("Некоректний ідентифікатор завдання.");
  }

  const user = await requireUser();

  await db.query("DELETE FROM tasks WHERE id = ? AND user_id = ?", [
    id,
    user.id,
  ]);

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/tasks");
}

export async function toggleTaskStatus(formData: FormData) {
  const id = Number(formData.get("id"));

  if (Number.isNaN(id)) {
    throw new Error("Некоректний ідентифікатор завдання.");
  }

    const user = await requireUser();

  await db.query(
    `
    UPDATE tasks
    SET is_completed = NOT is_completed
    WHERE id = ? AND user_id = ?
    `,
    [id, user.id]
  );

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/tasks");
}

import bcrypt from "bcryptjs";

export async function registerUser(formData: FormData) {
  const name = getTextValue(formData, "name");
  const email = getTextValue(formData, "email").toLowerCase();
  const password = getTextValue(formData, "password");

  if (!name) {
    throw new Error("Ім'я є обов'язковим.");
  }

  if (!email) {
    throw new Error("Email є обов'язковим.");
  }

  if (!password || password.length < 6) {
    throw new Error("Пароль має містити щонайменше 6 символів.");
  }

  const [existingUsers] = await db.query<any[]>(
    "SELECT id FROM users WHERE email = ? LIMIT 1",
    [email]
  );

  if (existingUsers[0]) {
    throw new Error("Користувач із таким email вже існує.");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await db.query(
    `
    INSERT INTO users
    (
      name,
      email,
      password_hash,
      role
    )
    VALUES (?, ?, ?, 'student')
    `,
    [name, email, passwordHash]
  );

  revalidatePath("/dashboard/admin");

  redirect("/login");
}

export async function loginUser(formData: FormData) {
  const email = getTextValue(formData, "email").toLowerCase();
  const password = getTextValue(formData, "password");

  if (!email) {
    throw new Error("Email є обов'язковим.");
  }

  if (!password) {
    throw new Error("Пароль є обов'язковим.");
  }

  const [users] = await db.query<any[]>(
    `
    SELECT id, name, email, password_hash, role
    FROM users
    WHERE email = ?
    LIMIT 1
    `,
    [email]
  );

  const user = users[0];

  if (!user) {
    throw new Error("Користувача з таким email не знайдено.");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password_hash);

  if (!isPasswordValid) {
    throw new Error("Невірний пароль.");
  }

  const cookieStore = await cookies();

  cookieStore.set("user_id", String(user.id), {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect("/dashboard");
}

export async function logoutUser() {
  const cookieStore = await cookies();

  cookieStore.delete("user_id");

  redirect("/login");
}