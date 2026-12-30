import { Board } from "@/components/board";
import { Desk } from "@/components/desk";
import { RestOffscreen } from "@/components/motion";
import { Scene } from "@/components/scene";
import { Today } from "@/components/today";
import { liveFigures } from "@/lib/live";
import { services } from "@/lib/services";
import { facts, pageMeta, site } from "@/lib/site";

const about = `Train live status, aaj ka mausam, mandi bhav, PIN code, IFSC, EMI calculator, photo resize aur PDF tools. ${services.length} free services ek jagah, bina login.`;
export const metadata = pageMeta("/", "Suvidha: train status, mausam, mandi bhav aur roz ke kaam ki free services", about, "home");

export default async function Home() {
  const live = await liveFigures();
  return (
    <main className="home">
      <RestOffscreen />
      <script type="application/ld+json" dangerouslySetInnerHTML={facts({ "@type": "WebSite", name: "Suvidha", alternateName: "सुविधा", url: `${site}/`, description: about, inLanguage: "hi-Latn" })} />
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
