import Link from "next/link";

export default function NotFound() {
  return (
    <main className="service">
      <header className="nameboard"><h1><span>Ye page nahi mila</span></h1></header>
      <p className="about">Link galat ho sakta hai. <Link href="/">Home page se service chuniye</Link>.</p>
    </main>
  );
}
