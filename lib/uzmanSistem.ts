export type AnketVerisi = {
  isik: "az" | "orta" | "cok";
  nem: "dusuk" | "normal" | "yuksek";  // ✅ "normal" eklendi
  deneyim: "baslangic" | "orta" | "ileri";
  cicek: "evet" | "hayir";
  sulama: "seyrek" | "orta" | "sik";
  evcil_hayvan: "evet" | "hayir";
  bebek_cocuk: "evet" | "hayir";
  bakim_zorlugu: "kolay" | "orta" | "zor";
  bakim_suresi: "az" | "orta" | "fazla";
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
  // Puanları başlat
  const puanlar: Record<string, number> = {};
  bitkiler.forEach(bitki => { puanlar[bitki.id] = 50; });

  // ============ IŞIK ============
  if (veri.isik === "az") {
    puanlar["pasa_kilici"] += 30;
    puanlar["baris_cicegi"] += 25;
    puanlar["calathea"] += 25;
    puanlar["kurdele_cicegi"] += 10;
    puanlar["orkide"] = (puanlar["orkide"] ?? 50) - 20;  // ✅ DÜZELTİLDİ: "orka" -> "orkide"
    puanlar["yukka"] = (puanlar["yukka"] ?? 50) - 20;
    puanlar["sukulent"] = (puanlar["sukulent"] ?? 50) - 15;
    puanlar["aloe_vera"] = (puanlar["aloe_vera"] ?? 50) - 15;
    puanlar["kalanchoe"] = (puanlar["kalanchoe"] ?? 50) - 15;
  } 
  else if (veri.isik === "orta") {
    puanlar["orkide"] += 30;
    puanlar["kaucuk"] += 25;
    puanlar["para_agaci"] += 25;
    puanlar["afrika_menekşesi"] += 25;
    puanlar["aska_merdiveni"] += 20;
    puanlar["kurdele_cicegi"] += 15;
    puanlar["pasa_kilici"] += 5;
    puanlar["calathea"] += 5;
    puanlar["baris_cicegi"] += 5;
  } 
  else if (veri.isik === "cok") {
    puanlar["aloe_vera"] += 30;
    puanlar["yukka"] += 30;
    puanlar["sukulent"] += 30;
    puanlar["kalanchoe"] += 25;
    puanlar["pasa_kilici"] = (puanlar["pasa_kilici"] ?? 50) - 15;
    puanlar["baris_cicegi"] = (puanlar["baris_cicegi"] ?? 50) - 15;
    puanlar["calathea"] = (puanlar["calathea"] ?? 50) - 15;
  }

  // ============ NEM (normal seçeneği eklendi) ============
  if (veri.nem === "yuksek") {
    puanlar["calathea"] += 25;
    puanlar["orkide"] += 25;
    puanlar["baris_cicegi"] += 15;
    puanlar["sukulent"] -= 15;
    puanlar["aloe_vera"] -= 10;
    puanlar["yukka"] -= 10;
  } 
  else if (veri.nem === "dusuk") {
    puanlar["sukulent"] += 20;
    puanlar["aloe_vera"] += 20;
    puanlar["pasa_kilici"] += 15;
    puanlar["yukka"] += 15;
    puanlar["calathea"] -= 20;
    puanlar["orkide"] -= 15;
  }
  // nem === "normal" ise hiçbir değişiklik yapma (nötr)

  // ============ DENEYİM ============
  if (veri.deneyim === "baslangic") {
    puanlar["pasa_kilici"] += 20;
    puanlar["sukulent"] += 20;
    puanlar["kurdele_cicegi"] += 20;
    puanlar["aloe_vera"] += 15;
    puanlar["calathea"] -= 15;
    puanlar["orkide"] -= 10;
  } 
  else if (veri.deneyim === "ileri") {
    puanlar["calathea"] += 20;
    puanlar["orkide"] += 20;
    puanlar["aska_merdiveni"] += 15;
  }

  // ============ ÇİÇEK İSTEĞİ ============
  if (veri.cicek === "evet") {
    puanlar["orkide"] += 30;
    puanlar["kalanchoe"] += 25;
    puanlar["afrika_menekşesi"] += 25;
    puanlar["baris_cicegi"] += 20;
    puanlar["pasa_kilici"] -= 10;
    puanlar["sukulent"] -= 10;
  } 
  else if (veri.cicek === "hayir") {
    puanlar["pasa_kilici"] += 15;
    puanlar["sukulent"] += 15;
    puanlar["orkide"] -= 15;
  }

  // ============ SULAMA ============
  if (veri.sulama === "seyrek") {
    puanlar["sukulent"] += 25;
    puanlar["pasa_kilici"] += 20;
    puanlar["aloe_vera"] += 20;
    puanlar["yukka"] += 15;
    puanlar["kalanchoe"] += 15;
    puanlar["baris_cicegi"] -= 15;
    puanlar["calathea"] -= 15;
    puanlar["aska_merdiveni"] -= 10;
  } 
  else if (veri.sulama === "sik") {
    puanlar["baris_cicegi"] += 25;
    puanlar["calathea"] += 20;
    puanlar["aska_merdiveni"] += 20;
    puanlar["sukulent"] -= 20;
    puanlar["aloe_vera"] -= 15;
    puanlar["pasa_kilici"] -= 10;
  }

  // ============ EVCİL HAYVAN ============
  if (veri.evcil_hayvan === "evet") {
    puanlar["kurdele_cicegi"] += 25;
    puanlar["afrika_menekşesi"] += 20;
    puanlar["calathea"] += 15;
    puanlar["pasa_kilici"] += 10;
    puanlar["baris_cicegi"] -= 10;
    puanlar["aloe_vera"] -= 8;
  }

  // ============ BEBEK/ÇOCUK ============
  if (veri.bebek_cocuk === "evet") {
    puanlar["kurdele_cicegi"] += 20;
    puanlar["afrika_menekşesi"] += 15;
    puanlar["sukulent"] += 15;
    puanlar["pasa_kilici"] += 10;
  }

  // ============ BAKIM ZORLUĞU ============
  if (veri.bakim_zorlugu === "kolay") {
    puanlar["pasa_kilici"] += 20;
    puanlar["sukulent"] += 25;
    puanlar["kurdele_cicegi"] += 20;
    puanlar["aloe_vera"] += 15;
    puanlar["calathea"] -= 15;
    puanlar["orkide"] -= 15;
  } 
  else if (veri.bakim_zorlugu === "zor") {
    puanlar["calathea"] += 20;
    puanlar["orkide"] += 20;
    puanlar["pasa_kilici"] -= 10;
    puanlar["sukulent"] -= 10;
  }

  // ============ HAVA TEMİZLEME ============
  if (veri.hava_temizleme === "evet") {
    puanlar["baris_cicegi"] += 25;
    puanlar["pasa_kilici"] += 20;
    puanlar["kurdele_cicegi"] += 15;
    puanlar["aloe_vera"] += 10;
  }

  // ============ BÜTÇE ============
  if (veri.butce === "dusuk") {
    puanlar["sukulent"] += 15;
    puanlar["kurdele_cicegi"] += 15;
    puanlar["pasa_kilici"] += 15;
  } 
  else if (veri.butce === "yuksek") {
    puanlar["orkide"] += 20;
    puanlar["calathea"] += 15;
    puanlar["kaucuk"] += 10;
  }

  // ============ BAKIM SÜRESİ (yeni eklendi) ============
  if (veri.bakim_suresi === "az") {
    puanlar["pasa_kilici"] += 15;
    puanlar["sukulent"] += 15;
    puanlar["aloe_vera"] += 10;
    puanlar["yukka"] += 10;
    puanlar["calathea"] -= 15;
    puanlar["aska_merdiveni"] -= 10;
  } 
  else if (veri.bakim_suresi === "fazla") {
    puanlar["calathea"] += 20;
    puanlar["aska_merdiveni"] += 15;
    puanlar["orkide"] += 10;
    puanlar["pasa_kilici"] -= 10;
    puanlar["sukulent"] -= 10;
  }

  // ============ EN YÜKSEK PUANLI BİTKİYİ BUL ============
  let enYuksekBitki = bitkiler[0];
  let enYuksekPuan = puanlar[enYuksekBitki.id] ?? 0;

  for (const bitki of bitkiler) {
    const puan = puanlar[bitki.id] ?? 0;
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