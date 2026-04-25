export type AnketVerisi = {
  isik: "az" | "orta" | "cok";
  nem: "dusuk" | "yuksek";
  deneyim: "baslangic" | "orta" | "ileri";
  cicek: "evet" | "hayir";
  sulama: "seyrek" | "orta" | "sik";
  evcil_hayvan: "evet" | "hayir";
  bebek_cocuk: "evet" | "hayir";
  bakim_zorlugu: "kolay" | "orta" | "zor";
  hava_temizleme: "evet" | "hayir";
  butce: "dusuk" | "orta" | "yuksek";
};

export type Bitki = {
  id: string;
  ad: string;
  resim: string;
  aciklama: string;
};

export const bitkiler: Bitki[] = [
  { id: "pasa_kilici", ad: "Paşa Kılıcı", resim: "pasa_kilici.jpg", aciklama: "Az ışık, seyrek sulama, dayanıklı." },
  { id: "aloe_vera", ad: "Aloe Vera", resim: "aloe_vera.jpg", aciklama: "Bol güneş, seyrek sulama." },
  { id: "kurdele_cicegi", ad: "Kurdele Çiçeği", resim: "kurdele_cicegi.jpg", aciklama: "Dayanıklı, evcil hayvanlar için güvenli." },
  { id: "baris_cicegi", ad: "Barış Çiçeği", resim: "baris_cicegi.jpg", aciklama: "Az ışık, düzenli su, hava temizler." },
  { id: "orkide", ad: "Orkide", resim: "orkide.jpg", aciklama: "Orta ışık, yüksek nem, özen ister." },
  { id: "calathea", ad: "Calathea", resim: "calathea.jpg", aciklama: "Gölge, yüksek nem, hareketli yapraklar." },
  { id: "kaucuk", ad: "Kauçuk", resim: "kaucuk.jpg", aciklama: "Orta ışık, düzenli sulama." },
  { id: "yukka", ad: "Yukka", resim: "yukka.jpg", aciklama: "Bol güneş, seyrek sulama." },
  { id: "sukulent", ad: "Sukulent", resim: "sukulent.jpg", aciklama: "Çok kolay bakım, az su." },
  { id: "kalanchoe", ad: "Kalanchoe", resim: "kalanchoe.jpg", aciklama: "Renkli çiçekler, az su." },
  { id: "para_agaci", ad: "Para Ağacı", resim: "para_agaci.jpg", aciklama: "Orta ışık, bereket sembolü." },
  { id: "afrika_menekşesi", ad: "Afrika Menekşesi", resim: "afrika_menekşesi.jpg", aciklama: "Orta ışık, evcil hayvanlar için güvenli." },
  { id: "aska_merdiveni", ad: "Aşk Merdiveni", resim: "aska_merdiveni.jpg", aciklama: "Orta ışık, düzenli sulama." },
];

export function bitkiOner(veri: AnketVerisi): Bitki {
  const puanlar: Record<string, number> = {};
  bitkiler.forEach(bitki => { puanlar[bitki.id] = 50; });

  // Işık
  if (veri.isik === "az") {
    puanlar["pasa_kilici"] += 30;
    puanlar["baris_cicegi"] += 25;
    puanlar["calathea"] += 25;
    puanlar["kurdele_cicegi"] += 10;
    puanlar["orkide"] = (puanlar["orkide"] || 50) - 20;
    puanlar["aloe_vera"] = (puanlar["aloe_vera"] || 50) - 15;
    puanlar["sukulent"] = (puanlar["sukulent"] || 50) - 15;
  } else if (veri.isik === "orta") {
    puanlar["orkide"] += 30;
    puanlar["kaucuk"] += 25;
    puanlar["para_agaci"] += 25;
    puanlar["afrika_menekşesi"] += 25;
    puanlar["aska_merdiveni"] += 20;
    puanlar["kurdele_cicegi"] += 15;
  } else if (veri.isik === "cok") {
    puanlar["aloe_vera"] += 30;
    puanlar["yukka"] += 30;
    puanlar["sukulent"] += 30;
    puanlar["kalanchoe"] += 25;
  }

  // Nem
  if (veri.nem === "yuksek") {
    puanlar["calathea"] += 25;
    puanlar["orkide"] += 25;
    puanlar["baris_cicegi"] += 15;
    puanlar["sukulent"] -= 15;
  } else {
    puanlar["sukulent"] += 20;
    puanlar["aloe_vera"] += 20;
    puanlar["pasa_kilici"] += 15;
    puanlar["calathea"] -= 20;
  }

  // Deneyim
  if (veri.deneyim === "baslangic") {
    puanlar["pasa_kilici"] += 20;
    puanlar["sukulent"] += 20;
    puanlar["kurdele_cicegi"] += 20;
    puanlar["calathea"] -= 15;
  } else if (veri.deneyim === "ileri") {
    puanlar["calathea"] += 20;
    puanlar["orkide"] += 20;
  }

  // Çiçek isteği
  if (veri.cicek === "evet") {
    puanlar["orkide"] += 30;
    puanlar["kalanchoe"] += 25;
    puanlar["afrika_menekşesi"] += 25;
    puanlar["baris_cicegi"] += 20;
  } else {
    puanlar["pasa_kilici"] += 15;
    puanlar["sukulent"] += 15;
  }

  // Sulama
  if (veri.sulama === "seyrek") {
    puanlar["sukulent"] += 25;
    puanlar["pasa_kilici"] += 20;
    puanlar["aloe_vera"] += 20;
    puanlar["baris_cicegi"] -= 15;
  } else if (veri.sulama === "sik") {
    puanlar["baris_cicegi"] += 25;
    puanlar["calathea"] += 20;
    puanlar["aska_merdiveni"] += 20;
    puanlar["sukulent"] -= 20;
  }

  // Evcil hayvan
  if (veri.evcil_hayvan === "evet") {
    puanlar["kurdele_cicegi"] += 25;
    puanlar["afrika_menekşesi"] += 20;
    puanlar["calathea"] += 15;
    puanlar["pasa_kilici"] += 10;
  }

  // Bebek/çocuk
  if (veri.bebek_cocuk === "evet") {
    puanlar["kurdele_cicegi"] += 20;
    puanlar["afrika_menekşesi"] += 15;
    puanlar["sukulent"] += 15;
  }

  // En yüksek puanlı bitki
  let enYuksekBitki = bitkiler[0];
  let enYuksekPuan = puanlar[enYuksekBitki.id] || 0;

  for (const bitki of bitkiler) {
    const puan = puanlar[bitki.id] || 0;
    if (puan > enYuksekPuan) {
      enYuksekPuan = puan;
      enYuksekBitki = bitki;
    }
  }

  return enYuksekBitki;
}

export function resimYolu(bitkiId: string): string {
  return `/images/${bitkiId}.jpg`;
}