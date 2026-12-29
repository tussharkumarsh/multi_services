import { RestOffscreen } from "@/components/motion";
import { Scene } from "@/components/scene";
import { SmartSearch } from "@/components/smart-search";
import { Tile } from "@/components/tile";
import { liveFigures } from "@/lib/live";
import { groups, services } from "@/lib/services";

export default async function Home() {
  const live = await liveFigures();
  if (!process.env.RAILRADAR_API_KEY) live["train-status"] = "Jald aa raha hai";
  return (
    <main>
      <RestOffscreen />
      <section className="hero">
        <Scene />
        <div className="hero-in">
          <h1><span>Roz ke sawaal,</span> <span>turant jawab.</span></h1>
          <p>Train, mausam, PIN code, sone ka bhaav aur baaki {services.length - 4} services. Free, bina login.</p>
          <SmartSearch />
        </div>
      </section>
      <div id="services" className="groups">
        {groups.map((g) => (
          <section key={g.title}>
            <h2>{g.title}</h2>
            <ul className="tiles">
              {g.slugs.map((x, i) => <Tile key={x} slug={x} live={live[x]} wide={i === 0 && g.slugs.length === 3} />)}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
