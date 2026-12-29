import Link from "next/link";
import { SmartSearch } from "@/components/smart-search";
import { liveFigures } from "@/lib/live";
import { services } from "@/lib/services";

export default async function Home() {
  const live = await liveFigures();
  if (!process.env.RAILRADAR_API_KEY) live["train-status"] = "Jald aa raha hai";
  return (
    <main>
      <section className="platform">
        <div className="signboard">
          <h1><span lang="hi">सुविधा</span><span>Suvidha</span></h1>
          <p>Roz ke kaam ki {services.length} services. Free, bina login.</p>
          <SmartSearch />
        </div>
        <div className="posts" aria-hidden="true"><i /><i /></div>
      </section>
      <section id="services" className="departures">
        <h2>Services</h2>
        <ul>
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/${s.slug}`}>
                <span className="hi" lang="hi">{s.hi}</span>
                <span className="nm">{s.name}<small>{s.what}</small></span>
                {live[s.slug] && <span className="lv">{live[s.slug]}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
