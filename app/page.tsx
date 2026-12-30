import { Board } from "@/components/board";
import { Desk } from "@/components/desk";
import { RestOffscreen } from "@/components/motion";
import { Scene } from "@/components/scene";
import { Today } from "@/components/today";
import { liveFigures } from "@/lib/live";

export default async function Home() {
  const live = await liveFigures();
  return (
    <main className="home">
      <RestOffscreen />
      <div className="top">
        <section className="hero">
          <Scene />
          <h1>Aaj kya kaam hai?</h1>
          <Desk />
        </section>
        <Today {...live} />
      </div>
      <Board />
    </main>
  );
}
