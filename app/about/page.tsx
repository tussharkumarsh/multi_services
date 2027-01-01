import Link from "next/link";
import { RestOffscreen } from "@/components/motion";
import { services } from "@/lib/services";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/about", "Suvidha ke baare mein, privacy aur jaankari ke source",
  "Suvidha kya hai, aapki search aur file ke saath kya hota hai, aur har service ki jaankari kahan se aati hai.", "home");

export default function About() {
  return (
    <main className="service page">
      <RestOffscreen />
      <header className="banner tone-lilac"><div><h1>Suvidha ke baare mein</h1><p>Roz ke chhote kaamon ke liye alag-alag website dhoondhne ki zaroorat na pade, isliye {services.length} services ek jagah hain.</p></div></header>
      <div className="tool prose">
        <h2>Suvidha kya hai</h2>
        <p>Suvidha ek free website hai jisme train status, mausam, mandi bhav, PIN code, bank IFSC, EMI calculator, photo aur PDF ke tool jaise kaam bina login ke ho jaate hain. Ye ek independent website hai, kisi sarkari vibhag, bank ya Indian Railways ki nahi.</p>
        <h2 id="privacy">Aapki privacy</h2>
        <ul>
          <li>Account nahi banana padta, aur naam, phone ya email nahi maanga jaata.</li>
          <li>Aapki search ka jawab data dene wali service se aata hai, isliye search us service tak jaati hai. Suvidha use save nahi karta.</li>
          <li>Photo resize, PDF tools aur QR code ka kaam aapke phone ya computer mein hi hota hai. Aapki file kahin bheji nahi jaati.</li>
          <li>Location tabhi li jaati hai jab aap allow karte hain. Uske baad site kholne par wo apne aap taaza hoti hai, aur browser ki settings se kabhi bhi band ho sakti hai.</li>
          <li>Aapki jagah ka naam OpenStreetMap se, mausam MET Norway se, aur paas ke restaurant, charging station ya hospital jaisi jagah unki service se aati hain, isliye location un tak jaati hai. Suvidha ke server par wo save nahi hoti.</li>
          <li>Aapki location ya chuna hua sheher aur animation ki pasand aapke browser mein hi rehti hai.</li>
          <li>Kitne log kaunsa page kholte hain, ye Vercel Analytics bina cookie ke ginta hai. Usme aapki search nahi jaati.</li>
        </ul>
        <h2 id="source">Jaankari kahan se aati hai</h2>
        <p>Jaankari badal sakti hai ya kabhi galat bhi ho sakti hai. Zaroori kaam se pehle official source par confirm kijiye.</p>
        <dl className="facts">
          {services.map((s) => (
            <div key={s.slug}><dt><Link href={`/${s.slug}`} prefetch={false}>{s.name}</Link></dt><dd>{s.source ? <a href={s.source.url} target="_blank" rel="noopener">{s.source.name}</a> : "Hisaab aapke browser mein hi hota hai"}</dd></div>
          ))}
        </dl>
      </div>
    </main>
  );
}
