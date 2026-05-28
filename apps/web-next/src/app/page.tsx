import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui" }}>
      <h1>Bueno</h1>
      <p>
        <Link href="/users">go to users</Link>
      </p>
    </main>
  );
}
