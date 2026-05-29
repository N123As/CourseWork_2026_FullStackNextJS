import { getMoodEntries } from "@/lib/data";

type MetricBarProps = {
  title: string;
  value: number;
  description: string;
  inverted?: boolean;};

function clamp(value: number) {
  return Math.min(10, Math.max(0, value));}

function getPercent(value: number) {
  return clamp(value) * 10;}

function getStatusLabel(value: number, inverted = false) {
  const score = inverted ? 10 - value : value;

  if (score >= 8) return "добрий стан";
  if (score >= 5) return "середній стан";
  return "потребує уваги";}

function MetricBar({ title, value, description, inverted = false }: MetricBarProps) {
  const safeValue = clamp(value);
  const percent = getPercent(safeValue);
  const visualPercent = inverted ? 100 - percent : percent;
  const status = getStatusLabel(safeValue, inverted);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="flex flex-col justify-between gap-2 md:flex-row md:items-center">
        <div>
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          <p className="mt-1 text-sm text-slate-400">{description}</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-white">{safeValue}/10</p>
          <p className="text-sm text-slate-400">{status}</p>
        </div>
      </div>

      <div className="mt-5 h-5 overflow-hidden rounded-full bg-slate-950 ring-1 ring-slate-800">
        <div
          className="fsf-gradient-bar h-full rounded-full transition-all duration-700"
          style={{
            width: `${visualPercent}%`,
            background:
              "linear-gradient(90deg, #ef4444 0%, #f97316 35%, #eab308 55%, #22c55e 100%)",
          }}
        />
      </div>

      <div className="mt-2 flex justify-between text-xs text-slate-500">
        <span>{inverted ? "високий ризик" : "низький рівень"}</span>
        <span>{inverted ? "стабільно" : "високий рівень"}</span>
      </div>
    </div>
  );
}

function DayBars({ date,
  mood,
  stress,
  energy,
}: {
  date: string;
  mood: number;
  stress: number;
  energy: number;
}) {
  const stressHealth = 10 - clamp(stress); 

  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="flex flex-col justify-between gap-2 md:flex-row md:items-center">
        <h3 className="text-lg font-semibold text-white">{date}</h3>

        <div className="flex flex-wrap gap-2 text-sm">
          <span className="rounded-full bg-blue-500/10 px-3 py-1 text-blue-200">
            Настрій {mood}/10
          </span>
          <span className="rounded-full bg-red-500/10 px-3 py-1 text-red-200">
            Стрес {stress}/10
          </span>
          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-200">
            Енергія {energy}/10
          </span>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <div className="mb-1 flex justify-between text-xs text-slate-400">
            <span>Настрій</span>
            <span>{mood*10}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-950">
            <div
              className="fsf-gradient-bar h-full rounded-full"
              style={{
                width: `${mood*10}%`,
                background:
                  "linear-gradient(90deg, #ef4444 0%, #f97316 35%, #eab308 55%, #22c55e 100%)",
              }}
            />
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs text-slate-400">
            <span>Стрес, інвертований показник стабільності</span>
            <span>{stressHealth * 10}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-950">
            <div
              className="fsf-gradient-bar h-full rounded-full"
              style={{
                width: `${stressHealth * 10}%`,
                background:
                  "linear-gradient(90deg, #ef4444 0%, #f97316 35%, #eab308 55%, #22c55e 100%)",
              }}
            />
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between text-xs text-slate-400">
            <span>Енергія</span>
            <span>{energy * 10}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-950">
            <div
              className="fsf-gradient-bar h-full rounded-full"
              style={{
                width: `${energy * 10}%`,
                background:
                  "linear-gradient(90deg, #ef4444 0%, #f97316 35%, #eab308 55%, #22c55e 100%)",
              }}
            />
          </div>
        </div>
      </div>
    </article>
  );
}

export default async function StatisticsPage() {
  const entries = await getMoodEntries();

  const total = entries.length;

  const averageMood =
    total > 0
      ? Math.round(
          entries.reduce((sum, entry) => sum + entry.mood_level, 0) / total
        )//
      : 0;

  const averageStress =
    total > 0
      ? Math.round(
          entries.reduce((sum, entry) => sum + entry.stress_level, 0) / total
        )//
      : 0;

  const averageEnergy =
    total > 0
      ? Math.round(
          entries.reduce((sum, entry) => sum + entry.energy_level, 0) / total
        )//
      : 0;

  const redSignals =entries.filter(
    (entry) => entry.detected_signal === "red"
  ).length;

  const orangeSignals =entries.filter(
    (entry) => entry.detected_signal === "orange"
  ).length;

  const greenSignals =entries.filter(
    (entry) => entry.detected_signal === "green"
  ).length;

  return (
    <div>
      <div>
        <h1 className="text-3xl font-bold">Статистика стану</h1>
        <p className="mt-2 text-slate-400">
          Візуалізація настрою, рівня стресу, енергії та автоматично визначених
          сигналів.
        </p>
      </div>

      {total === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6 text-slate-400">
          Поки немає щоденних записів. Додайте перший запис, щоб побачити
          статистику.
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-4 xl:grid-cols-3">
            <MetricBar
              title="Середній настрій"
              value={averageMood}
              description="Чим вище значення, тим кращий загальний емоційний стан."
            />

            <MetricBar
              title="Середній стрес"
              value={averageStress}
              inverted
              description="Для стресу шкала інвертована: нижчий стрес означає кращий стан."
            />

            <MetricBar
              title="Середня енергія"
              value={averageEnergy}
              description="Показує середній рівень ресурсу та активності студента."
            />
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            <div className="fsf-glow rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <p className="text-sm text-slate-400">Усього записів </p>  
              <p className="mt-2 text-3xl font-bold">{total}</p> 
            </div>

            <div className="rounded-2xl border border-red-900/70 bg-red-950/20 p-5">
              <p className="text-sm text-red-200">Червоні сигнали </p>  
              <p className="mt-2 text-3xl font-bold text-red-200">
                {redSignals}
              </p>
            </div>

            <div className="rounded-2xl border border-orange-900/70 bg-orange-950/20 p-5">
              <p className="text-sm text-orange-200">Помаранчеві сигнали </p>  
              <p className="mt-2 text-3xl font-bold text-orange-200">
                {orangeSignals}
              </p>

            </div>

            <div className="rounded-2xl border border-emerald-900/70 bg-emerald-950/20 p-5">
              <p className="text-sm text-emerald-200">Зелені сигнали </p> 
              <p className="mt-2 text-3xl font-bold text-emerald-200">
                {greenSignals}
              </p>
            </div>
          </div>

          <section className="mt-8">
            <h2 className="text-2xl font-bold">Динаміка за записами </h2> 
            <p className="mt-2 text-slate-400">
              Кожен блок показує окремий щоденний запис. Для стресу відображено
              інвертований показник стабільності : чим довша зелена шкала, тим
              нижче навантаження
            </p>

            <div className="mt-6 grid gap-4">
              {entries.map((entry) =>(
                <DayBars
                  key={entry.id}
                  date={new Date(entry.created_at).toLocaleDateString("uk-UA")}
                  mood={entry.mood_level}
                  stress={entry.stress_level}
                  energy={entry.energy_level}
                />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}