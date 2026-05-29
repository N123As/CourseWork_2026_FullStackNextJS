export const currentUser = {
  name: "Студент",
  email: "student@example.com",
  role: "student",
};

export const moodEntries = [
  {
    id: "1",
    date: "2026-05-21",
    mood: 7,
    stress: 6,
    energy: 5,
    note: "Було багато навчальних завдань, але загальний стан стабільний.",
  },
  {
    id: "2",
    date: "2026-05-22",
    mood: 5,
    stress: 8,
    energy: 4,
    note: "Високий рівень стресу через дедлайни.",
  },
  {
    id: "3",
    date: "2026-05-23",
    mood: 8,
    stress: 4,
    energy: 7,
    note: "Краще самопочуття після відпочинку.",
  },
];

export const tasks = [
  {
    id: "1",
    title: "Підготувати матеріали до курсової",
    description: "Описати функціональні вимоги та структуру додатку.",
    priority: "Високий",
    completed: false,
  },
  {
    id: "2",
    title: "Додати щоденний запис",
    description: "Перевірити форму створення запису настрою.",
    priority: "Середній",
    completed: true,
  },
  {
    id: "3",
    title: "Переглянути статистику",
    description: "Перевірити відображення базових показників.",
    priority: "Низький",
    completed: false,
  },
];

export const users = [
  {
    id: "1",
    name: "Іван Петренко",
    email: "ivan@example.com",
    role: "student",
    entriesCount: 12,
    tasksCount: 5,
  },
  {
    id: "2",
    name: "Марія Коваль",
    email: "maria@example.com",
    role: "student",
    entriesCount: 8,
    tasksCount: 3,
  },
  {
    id: "3",
    name: "Адміністратор",
    email: "admin@example.com",
    role: "admin",
    entriesCount: 0,
    tasksCount: 0,
  },
];