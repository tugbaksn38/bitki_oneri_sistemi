"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { bitkiOner, AnketVerisi, Bitki } from "@/lib/uzmanSistem";
import SonucKart from "@/components/SonucKart";

export default function SonucPage() {
  const [bitki] = useState<Bitki | null>(() => {
    // State initializer içinde veriyi al ve hesapla
    if (typeof window !== "undefined") {
      const veriStr = sessionStorage.getItem("anket");
      if (veriStr) {
        try {
          const veri: AnketVerisi = JSON.parse(veriStr);
          return bitkiOner(veri);
        } catch (error) {
          console.error("Hata:", error);
        }
      }
    }
    return null;
  });
  
  const router = useRouter();

  // Veri yoksa ana sayfaya yönlendir
  if (!bitki) {
    if (typeof window !== "undefined") {
      router.push("/");
    }
    return <div>🌱 Yönlendiriliyor...</div>;
  }

  return <SonucKart bitki={bitki} />;
}