import { Button } from "./Components/Button";

export function Header() {
    return (
        <div className="flex items-center justify-between">
            <div>
                <div className="flex items-center justify-between gap-1.5">
                    <h1 className="text-3xl font-bold">Habit Tracker</h1>
                </div>
                <div>
                    {/* Here how much task done in a day completed and uncompleted both */}
                    <p className="text-zinc-400 text-sm">1/1 done today</p>
                </div>
            </div>

            <div className="flex flex-col items-end gap-1">
                <div className="text-zinc-400 text-sm">
                    <p>April 6 - April 12</p>
                </div>
                <div className="flex justify-between gap-2">
                    <Button
                        variant="secondary"
                        onClick={() => console.log("Previous week")}
                    >
                        Prev
                    </Button>
                    <Button
                        variant="secondary"
                        onClick={() => console.log("Next week")}
                    >
                        Next
                    </Button>
                </div>
            </div>
        </div>
    );
}