export type AnketVerisi = {
  isik: "az" | "orta" | "cok";
  nem?: "dusuk" | "yuksek";
  deneyim?: "baslangic" | "orta" | "ileri";
  cicek?: "evet" | "hayir";
  sulama?: "seyrek" | "orta" | "sik";
  evcil_hayvan?: "evet" | "hayir";
  bebek_cocuk?: "evet" | "hayir";
  bakim_zorlugu?: "kolay" | "orta" | "zor";
  bakim_suresi?: "az" | "orta" | "fazla";
  hava_temizleme?: "evet" | "hayir";
  butce?: "dusuk" | "orta" | "yuksek";
};

export type Bitki = {
  id: string;
  ad: string;
  resim: string;
  aciklama: string;
};

// Bitki listesi
export const bitkiler: Bitki[] = [
  { id: "ask_merdiveni", ad: "Aşk Merdiveni", resim: "ask_merdiveni.jpg", aciklama: "Orta ışık sever, düzenli sulama ister." },
  { id: "pasa_kilici", ad: "Paşa Kılıcı", resim: "pasa_kilici.jpg", aciklama: "Az ışıkta yaşar, seyrek sulama yeterli." },
  { id: "aloe_vera", ad: "Aloe Vera", resim: "aloe_vera.jpg", aciklama: "Bol güneş sever, seyrek sulama." },
  { id: "baris_cicegi", ad: "Barış Çiçeği", resim: "baris_cicegi.jpg", aciklama: "Az ışıkta çiçek açar, düzenli su." },
  { id: "yukka", ad: "Yukka", resim: "yukka.jpg", aciklama: "Bol güneş, seyrek sulama." },
  { id: "orkide", ad: "Orkide", resim: "orkide.jpg", aciklama: "Orta ışık, yüksek nem, özen ister." },
  { id: "kurdele_cicegi", ad: "Kurdele Çiçeği", resim: "kurdele_cicegi.jpg", aciklama: "Dayanıklı, her koşulda yaşar." },
  { id: "calathea", ad: "Calathea", resim: "calathea.jpg", aciklama: "Gölge ve yüksek nem sever." },
  { id: "kaucuk", ad: "Kauçuk", resim: "kaucuk.jpg", aciklama: "Orta ışık, düzenli sulama." },
];

// Ana uzman sistem - Direkt bitki döndürür
export function bitkiOner(veri: AnketVerisi): Bitki {
  
  // KURAL 1: Evcil hayvan varsa → Kurdele Çiçeği (güvenli)
  if (veri.evcil_hayvan === "evet") {
    return bitkiler.find(b => b.id === "kurdele_cicegi")!;
  }

  // KURAL 2: Bebek/çocuk varsa → Kurdele Çiçeği veya Paşa Kılıcı
  if (veri.bebek_cocuk === "evet") {
    return bitkiler.find(b => b.id === "kurdele_cicegi")!;
  }

  // KURAL 3: Işık AZ
  if (veri.isik === "az") {
    if (veri.deneyim === "baslangic") {
      return bitkiler.find(b => b.id === "pasa_kilici")!;
    } else {
      if (veri.nem === "yuksek") {
        return bitkiler.find(b => b.id === "calathea")!;
      } else {
        return bitkiler.find(b => b.id === "baris_cicegi")!;
      }
    }
  }

  // KURAL 4: Işık ORTA
  if (veri.isik === "orta") {
    if (veri.cicek === "evet") {
      return bitkiler.find(b => b.id === "orkide")!;
    } else {
      if (veri.deneyim === "baslangic") {
        return bitkiler.find(b => b.id === "kurdele_cicegi")!;
      } else {
        return bitkiler.find(b => b.id === "kaucuk")!;
      }
    }
  }

  // KURAL 5: Işık ÇOK
  if (veri.isik === "cok") {
    if (veri.sulama === "seyrek") {
      return bitkiler.find(b => b.id === "aloe_vera")!;
    } else if (veri.sulama === "sik") {
      return bitkiler.find(b => b.id === "ask_merdiveni")!;
    } else {
      // sulama orta
      if (veri.cicek === "evet") {
        return bitkiler.find(b => b.id === "yukka")!;
      } else {
        return bitkiler.find(b => b.id === "aloe_vera")!;
      }
    }
  }

  // Varsayılan
  return bitkiler.find(b => b.id === "kurdele_cicegi")!;
}

// Resim yolu yardımcısı
export function resimYolu(bitkiId: string): string {
  return `/images/${bitkiId}.jpg`;
}