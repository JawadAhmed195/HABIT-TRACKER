import { startOfWeek, endOfWeek, eachDayOfInterval, format } from "date-fns";

export type Habit = {
    id: string;
    name: string;
};

type HabitListProps = {
    habits: Habit[];
};



export function Habitlist({ habits }: HabitListProps) {
    if (habits.length === 0) {
        return (
            <p className="text-center text-zinc-500 py-12">
                No habits yet. Add one above to get started!
            </p>
        );
    }

    return (
        <div className="flex flex-col gap-3">
            {habits.map((habit) => (
                <HabitItem key={habit.id} habit={habit} />
            ))}
        </div>
    );
}

type HabitItemProps = {
    habit: { id: string; name: string };
};


function HabitItem({ habit }: HabitItemProps) {
    const visibleDates = eachDayOfInterval({
        start: startOfWeek(new Date()),
        end: endOfWeek(new Date()),
    });

    return (
        <div className="rounded-xl bg-zinc-800 p-4">
            <div className="flex flex-col gap-2">
                <div className="flex flex-row items-center gap-3">
                    <span className="font-medium">{habit.name}</span>
                    <span className="text-sm text-amber-400">🔥3</span>
                    <button className="bg-violet-600 hover:bg-violet-400 transition-colors rounded px-2 py-1 disabled:opacity-30 disabled:cursor-not-allowed hover:cursor-pointer">
                        Delete
                    </button>
                </div>
                <div className="flex flex-row gap-2 pt-2">
                    {visibleDates.map((date) => (
                        <button
                            key={date.toISOString()}
                            className="flex flex-col items-center bg-violet-600 hover:bg-violet-400 transition-colors rounded px-2 py-1 disabled:opacity-30 disabled:cursor-not-allowed hover:cursor-pointer"
                        >
                            <span className="text-xs">{format(date, "EEE")}</span>
                            <span className="text-xs font-semibold">{format(date, "d")}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}