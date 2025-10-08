import Hero from "@/components/hero";
import { getServerSession } from "next-auth";

export default function Home() {
  const session = getServerSession();
  console.log("Session in page.tsx:", session);
  return (
    <div>
      <Hero />

    </div>
  );
}
