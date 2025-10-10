import Hero from "@/components/hero";
import { getServerSession } from "next-auth";

export default async function Home() {
  const session = await getServerSession();
  console.log("Session in page.tsx:", session);
  return (
    <div>
      <Hero />

    </div>
  );
}
