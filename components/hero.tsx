import { Button } from "./ui/button";

export default function Hero() {
  return (
    <section className="w-full flex flex-col items-center justify-center h-[80vh] gap-4">
      <p className="text-sm border border-white-300 bg-cyan-400-300 rounded-full px-2 hover:bg-cyan-100">
        ✨AI powered note taking
      </p>
      <h1 className="text-5xl font-bold">
        Your notes, organized and accessible.
      </h1>
      <p className="text-lg">
        Keep track of your thoughts and ideas with ease.
      </p>

      <Button>Get Started</Button>
    </section>
  );
}
