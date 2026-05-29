export type DetectedSignal = "green" | "orange" | "red" | "neutral";

type SignalResult = {
  signal: DetectedSignal;
  keywords: string[];
  recommendation: string;
};

const redKeywords = [
  "суїци",
  "suicid",
  "самогуб",
  "самогубство",
  "самоушкод",
  "selfharm",
  "self-harm",
  "self hamr",
  "self harm",
  "селф харм",
  "селфхарм",
  "селф-харм",
  "не хочу жити",
  "завдати собі шкоди",
  "нашкодити собі",
  "завалити себе",
  "не хочу жить",
  "не хочу жииь",
];

const orangeKeywords = [
  "ненавиджу",
  "ненавижу",
  "ненависть",
  "хейт",
  "дедлайн",
  "deadline",
  "стрес",
  "нерв",
  "тривога",
  "паніка",
  "втома",
  "втомився",
  "втомилась",
  "вигоряння",
  "виснаження",
  "перевантаження",
  "погано",
  "важко",
  "недобре",
];

const greenKeywords = [
  "справився",
  "справилась",
  "позитив",
  "виконав завдання",
  "виконала завдання",
  "зробив",
  "зробила",
  "добре",
  "краще",
  "відпочив",
  "відпочила",
  "успіх",
  "полегшення",
  "стабільно",
];

function findKeywords(text: string, keywords: string[]) {
  return keywords.filter((keyword) => text.includes(keyword));
}

export function analyzeMoodNote(note: string): SignalResult {
  const normalizedNote = note.toLowerCase().trim();

  const redMatches = findKeywords(normalizedNote, redKeywords);
  const orangeMatches = findKeywords(normalizedNote, orangeKeywords);
  const greenMatches = findKeywords(normalizedNote, greenKeywords);

  if (redMatches.length > 0) {
    return {
      signal: "red",
      keywords: redMatches,
      recommendation:
        "Виявлено потенційно кризовий сигнал. Рекомендується звернутися по підтримку до близьких людей, куратора, психолога або відповідних служб допомоги.",
    };
  }

  if (orangeMatches.length > 0) {
    return {
      signal: "orange",
      keywords: orangeMatches,
      recommendation:
        "Виявлено ознаки підвищеного емоційного навантаження. Рекомендується зробити коротку перерву, зменшити навантаження та розділити завдання на менші частини.",
    };
  }

  if (greenMatches.length > 0) {
    return {
      signal: "green",
      keywords: greenMatches,
      recommendation:
        "Виявлено позитивну динаміку. Рекомендується продовжувати вести щоденні записи та підтримувати стабільний режим.",
    };
  }

  return {
    signal: "neutral",
    keywords: [],
    recommendation:
      "Критичних або позитивних ключових сигналів не виявлено. Рекомендується продовжувати регулярне відстеження стану.",
  };
}

