import Link from "next/link";

export default function NotFound() {
  return (
    <main className="service">
      <header className="banner tone-indigo"><div><h1>Ye page nahi mila</h1><p>Link galat ho sakta hai. <Link href="/">Home page se service chuniye</Link>.</p></div></header>
    </main>
  );
}
