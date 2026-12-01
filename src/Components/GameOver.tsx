interface GameOverProps {
  setStartScreen: React.Dispatch<React.SetStateAction<boolean>>;
}
const GameOver = ({ setStartScreen }: GameOverProps) => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 px-4">
      <section className="w-full max-w-md rounded-3xl border border-white/70 bg-white/80 p-10 text-center shadow-2xl shadow-indigo-200/60 backdrop-blur">
        <div className="mb-5 text-6xl" aria-hidden="true">
          🎉
        </div>
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-indigo-500">
          Nice work!
        </p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-800">
          Game over
        </h1>
        <p className="mt-3 text-slate-500">You matched every pair.</p>
        <button
          className="mt-8 w-full rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300"
          onClick={() => {
            setStartScreen(true);
          }}
        >
          Back to home
        </button>
      </section>
    </main>
  );
};

export default GameOver;
