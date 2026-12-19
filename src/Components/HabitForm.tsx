import { useState } from "react";

type HabitFormProps = {
    addHabit: (name: string) => void;
};

export function HabitForm({addHabit}: HabitFormProps) {
    const [name, setName] = useState("");
    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        addHabit(name);
        setName("");
    }
    
    return(<>
    <form className="flex gap-2 py-4" onSubmit={handleSubmit}>
        <input type="text" name="habits" id="habits" placeholder="New habit.." className="flex-1 rounded-2xl bg-zinc-800 py-2 outline-none focus-visible:ring-2 focus-visible:ring-violet-500 placeholder:text-zinc-500 px-5" value={name} onChange={(e) => setName(e.target.value)}/>
        <button className="bg-violet-600 hover:bg-violet-400 transition-colors rounded px-2 py-1 disabled:opacity-30 disabled:cursor-not-allowed hover:cursor-pointer">Add habit</button>
    </form>
    <p className="text-zinc-400">{name}</p>
    </>);
}