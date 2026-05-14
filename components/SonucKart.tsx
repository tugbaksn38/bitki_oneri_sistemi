// bitki\components\SonucKart.tsx

import { useState } from "react";  
import Image from "next/image";
import Link from "next/link";
import { Bitki, resimYolu } from "@/lib/uzmanSistem";

// ✅ Resmin yüklenememesi durumunda yedek resim göster
const FALLBACK_IMAGE = "/images/placeholder.jpg";

export default function SonucKart({ bitki }: { bitki: Bitki }) {
  // ✅ Resim yolunu al, hata durumunda fallback kullan
  const imagePath = resimYolu(bitki.id);
  const [imgSrc, setImgSrc] = useState(imagePath);

  return (
    <div className="kart">
      <h2>🌿 Sizin için önerilen bitki:</h2>
      <h1 style={{ color: "#27d587", marginBottom: "1rem" }}>{bitki.ad}</h1>
      
      <div style={{ 
        width: 250, 
        height: 250, 
        position: "relative",
        borderRadius: "1rem",
        overflow: "hidden"
      }}>
        <Image
          src={imgSrc}
          alt={bitki.ad}
          fill
          sizes="250px"
          style={{ objectFit: "cover" }}
          onError={() => setImgSrc(FALLBACK_IMAGE)}  // ✅ Resim yoksa placeholder göster
        />
      </div>
      
      <p style={{ margin: "1rem 0", maxWidth: "400px", textAlign: "center" }}>
        {bitki.aciklama}
      </p>
      
      <Link href="/">
        <button style={{
          marginTop: "1rem",
          padding: "0.75rem 1.5rem",
          backgroundColor: "#27d587",
          color: "white",
          border: "none",
          borderRadius: "2rem",
          cursor: "pointer",
          fontWeight: "bold"
        }}>
          🔁 Yeni öneri al
        </button>
      </Link>
    </div>
  );
}