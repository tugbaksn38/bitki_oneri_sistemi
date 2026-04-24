"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { bitkiOner, AnketVerisi, Bitki } from "@/lib/uzmanSistem";
import SonucKart from "@/components/SonucKart";

export default function SonucPage() {
  const [bitki, setBitki] = useState<Bitki | null>(null);
  const router = useRouter();

  useEffect(() => {
    const veriStr = sessionStorage.getItem("anket");
    if (!veriStr) {
      router.push("/");
      return;
    }
    const veri: AnketVerisi = JSON.parse(veriStr);
    const sonuc = bitkiOner(veri);
    setBitki(sonuc);
  }, [router]);

  if (!bitki) return <div>🌱 Öneri hesaplanıyor...</div>;

  return <SonucKart bitki={bitki} />;
}