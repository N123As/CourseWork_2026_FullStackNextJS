import { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/session";

export type MoodEntry = {
  id: number;
  user_id: number;
  mood_level: number;
  stress_level: number;
  energy_level: number;
  note: string | null;
  detected_signal: "green" | "orange" | "red" | "neutral";
  detected_keywords: string | null;
  recommendation: string | null;
  created_at: Date;
};

export type Task = {
  id: number;
  user_id: number;
  title: string;
  description: string | null;
  priority: "low" | "medium" | "high";
  is_completed: boolean;
  created_at: Date;
  updated_at: Date;
};

export type UserActivity = {
  id: number;
  name: string;
  email: string;
  role: "student" | "admin";
  entriesCount: number;
  tasksCount: number;
  activeTasksCount: number;
  averageStress: number;
  redSignalsCount: number;
  orangeSignalsCount: number;
  greenSignalsCount: number;
  lastEntryDate: Date | null;
};

export type MoodEntryFilters = {
  query?: string;
  signal?: string;
  sort?: string;
  stress?: string;
};

export async function getMoodEntries(filters?: MoodEntryFilters) {
  const user = await getSessionUser();

  if (!user) {
    return [];
  }

  const conditions = ["user_id = ?"];
  const values: Array<string | number> = [user.id];

  if (filters?.query) {
    conditions.push("note LIKE ?");
    values.push(`%${filters.query}%`);
  }

  if (
    filters?.signal &&
    ["green", "orange", "red", "neutral"].includes(filters.signal)
  ) {
    conditions.push("detected_signal = ?");
    values.push(filters.signal);
  }

  if (filters?.stress === "high") {
    conditions.push("stress_level >= ?");
    values.push(7);
  }

  const orderBy = filters?.sort === "oldest" ? "ASC" : "DESC";

  const [rows] = await db.query<RowDataPacket[]>(
    `
    SELECT 
      id,
      user_id,
      mood_level,
      stress_level,
      energy_level,
      note,
      detected_signal,
      detected_keywords,
      recommendation,
      created_at
    FROM mood_entries
    WHERE ${conditions.join(" AND ")}
    ORDER BY created_at ${orderBy}
    `,
    values
  );

  return rows as MoodEntry[];
}

export async function getTasks() {
  const user = await getSessionUser();

  if (!user) {
    return [];
  }

  const [rows] = await db.query<RowDataPacket[]>(
    `
    SELECT 
      id,
      user_id,
      title,
      description,
      priority,
      is_completed,
      created_at,
      updated_at
    FROM tasks
    WHERE user_id = ?
    ORDER BY created_at DESC
    `,
    [user.id]
  );

  return rows as Task[];
}

export async function getDashboardStats() {
  const user = await getSessionUser();

  if (!user) {
    return {
      averageMood: 0,
      averageStress: 0,
      averageEnergy: 0,
      activeTasks: 0,
    };
  }

  const [moodRows] = await db.query<RowDataPacket[]>(
    `
    SELECT
      ROUND(AVG(mood_level)) AS averageMood,
      ROUND(AVG(stress_level)) AS averageStress,
      ROUND(AVG(energy_level)) AS averageEnergy
    FROM mood_entries
    WHERE user_id = ?
    `,
    [user.id]
  );

  const [taskRows] = await db.query<RowDataPacket[]>(
    `
    SELECT COUNT(*) AS activeTasks
    FROM tasks
    WHERE user_id = ? AND is_completed = false
    `,
    [user.id]
  );

  return {
    averageMood: Number(moodRows[0]?.averageMood || 0),
    averageStress: Number(moodRows[0]?.averageStress || 0),
    averageEnergy: Number(moodRows[0]?.averageEnergy || 0),
    activeTasks: Number(taskRows[0]?.activeTasks || 0),
  };
}

export async function getUsersActivity() {
  const [rows] = await db.query<RowDataPacket[]>(
    `
    SELECT 
      users.id,
      users.name,
      users.email,
      users.role,

      COUNT(DISTINCT mood_entries.id) AS entriesCount,
      COUNT(DISTINCT tasks.id) AS tasksCount,

      COUNT(DISTINCT CASE 
        WHEN tasks.is_completed = false THEN tasks.id 
      END) AS activeTasksCount,

      COALESCE(ROUND(AVG(mood_entries.stress_level)), 0) AS averageStress,

      COUNT(DISTINCT CASE 
        WHEN mood_entries.detected_signal = 'red' THEN mood_entries.id 
      END) AS redSignalsCount,

      COUNT(DISTINCT CASE 
        WHEN mood_entries.detected_signal = 'orange' THEN mood_entries.id 
      END) AS orangeSignalsCount,

      COUNT(DISTINCT CASE 
        WHEN mood_entries.detected_signal = 'green' THEN mood_entries.id 
      END) AS greenSignalsCount,

      MAX(mood_entries.created_at) AS lastEntryDate

    FROM users
    LEFT JOIN mood_entries ON mood_entries.user_id = users.id
    LEFT JOIN tasks ON tasks.user_id = users.id
    GROUP BY users.id, users.name, users.email, users.role, users.created_at
    ORDER BY redSignalsCount DESC, orangeSignalsCount DESC, averageStress DESC, users.created_at DESC
    `
  );

  return rows as UserActivity[];
}

export async function getMoodEntryById(id: number) {
  const user = await getSessionUser();

  if (!user) {
    return undefined;
  }

  const [rows] = await db.query<RowDataPacket[]>(
    `
    SELECT 
      id,
      user_id,
      mood_level,
      stress_level,
      energy_level,
      note,
      detected_signal,
      detected_keywords,
      recommendation,
      created_at
    FROM mood_entries
    WHERE id = ? AND user_id = ?
    LIMIT 1
    `,
    [id, user.id]
  );

  return rows[0] as MoodEntry | undefined;
}

export async function getTaskById(id: number) {
  const user = await getSessionUser();

  if (!user) {
    return undefined;
  }

  const [rows] = await db.query<RowDataPacket[]>(
    `
    SELECT 
      id,
      user_id,
      title,
      description,
      priority,
      is_completed,
      created_at,
      updated_at
    FROM tasks
    WHERE id = ? AND user_id = ?
    LIMIT 1
    `,
    [id, user.id]
  );

  return rows[0] as Task | undefined;
}