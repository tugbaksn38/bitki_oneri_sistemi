import Image from "next/image";
import Link from "next/link";
import { Bitki, resimYolu } from "@/lib/uzmanSistem";

export default function SonucKart({ bitki }: { bitki: Bitki }) {
  return (
    <div className="kart">
      <h2>🌿 Sizin için önerilen bitki:</h2>
      <h1 style={{ color: "#27d587" }}>{bitki.ad}</h1>
      <Image
        src={resimYolu(bitki.id)}
        alt={bitki.ad}
        width={250}
        height={250}
        style={{ objectFit: "cover", borderRadius: "1rem" }}
      />
      <p style={{ margin: "1rem 0", maxWidth: "400px" }}>{bitki.aciklama}</p>
      <Link href="/">
        <button>🔁 Yeni öneri al</button>
      </Link>
    </div>
  );
}