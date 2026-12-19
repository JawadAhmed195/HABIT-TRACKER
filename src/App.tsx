import { useState } from 'react';
import './App.css';
import { Header } from './Header';
import { HabitForm } from './Components/HabitForm';
import { Habitlist, Habit } from './Components/HabitList';

function App() {
  const [habits, setHabits] = useState([<Habit id="1" name="Drink water" />]);

  function addHabit(name: string) {
    const newHabit: Habit = { id: crypto.randomUUID(), name };
    setHabits([...habits, newHabit]);
  }
  
  return (<>
    <div className="max-w-2xl mx-auto p-4 flex flex-col">
      <Header/>
      <HabitForm addHabit={addHabit} />
      <Habitlist habits={habits} />
    </div>
  </>);
}

export default App;