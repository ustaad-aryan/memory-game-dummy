import type { FormEvent } from "react";

interface StartScreenProps {
  handleForm: (e: FormEvent) => void;
}
const StartScreen = ({ handleForm }: StartScreenProps) => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 px-4">
      <section className="w-full max-w-md rounded-3xl border border-white/70 bg-white/80 p-8 shadow-2xl shadow-indigo-200/60 backdrop-blur sm:p-10">
        <div className="mb-7 text-center">
          <div className="mb-4 text-6xl" aria-hidden="true">
            🧠
          </div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-indigo-500">
            Memory game
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-800">
            Ready to play?
          </h1>
          <p className="mt-2 text-slate-500">
            Choose a difficulty to get started.
          </p>
        </div>
        <form onSubmit={handleForm} className="space-y-5">
          <div>
            <label
              htmlFor="difficulty"
              className="mb-2 block text-sm font-semibold text-slate-700"
            >
              Difficulty
            </label>
            <select
              name="difficulty"
              id="difficulty"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-700 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300"
          >
            Start game
          </button>
        </form>
      </section>
    </main>
  );
};

export default StartScreen;
