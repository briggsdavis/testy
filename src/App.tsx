import { useMutation, useQuery } from "convex/react";
import { useState } from "react";
import { api } from "../convex/_generated/api";

export default function App() {
  const data = useQuery(api.myFunctions.listNumbers, { count: 20 });
  const addNumber = useMutation(api.myFunctions.addNumber);
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = Number(input);
    if (!Number.isFinite(value)) return;
    void addNumber({ value });
    setInput("");
  };

  return (
    <main className="p-8 flex flex-col gap-4 max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="number"
          step="any"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a number"
          className="flex-1 rounded-md border-2 border-slate-300 dark:border-slate-700 bg-light dark:bg-dark p-2"
        />
        <button
          type="submit"
          className="rounded-md bg-dark dark:bg-light text-light dark:text-dark px-4 py-2"
        >
          Add
        </button>
      </form>
      <ul className="flex flex-col gap-1">
        {data?.numbers.map((n, i) => (
          <li key={i} className="font-mono">
            {n}
          </li>
        ))}
      </ul>
    </main>
  );
}
