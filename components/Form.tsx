// bitki\components\Form.tsx

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnketVerisi } from "@/lib/uzmanSistem";

export default function Form() {
  const router = useRouter();
  const [formData, setFormData] = useState<AnketVerisi>({
    isik: "orta",
    nem: "normal",     // ✅ "normal" olarak değiştirildi
    deneyim: "baslangic",
    cicek: "hayir",
    sulama: "orta",
    evcil_hayvan: "hayir",
    bebek_cocuk: "hayir",
    bakim_zorlugu: "orta",
    bakim_suresi: "orta",
    hava_temizleme: "hayir",
    butce: "orta",
  });

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sessionStorage.setItem("anket", JSON.stringify(formData));
    router.push("/sonuc");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="soru">
        <label>💡 Doğal ışık seviyesi</label>
        <select name="isik" value={formData.isik} onChange={handleChange}>
          <option value="az">Az (loş ışık)</option>
          <option value="orta">Orta (aydınlık)</option>
          <option value="cok">Çok (bol güneşli)</option>
        </select>
      </div>

      <div className="soru">
        <label>💧 Ortam nem durumu</label>
        <select name="nem" value={formData.nem} onChange={handleChange}>
          <option value="dusuk">Düşük (kuru hava)</option>
          <option value="normal">Normal (ortalama nem)</option>   {/* ✅ "normal" eklendi */}
          <option value="yuksek">Yüksek (nemli)</option>
        </select>
      </div>

      <div className="soru">
        <label>⏱️ Bakım süresi</label>
        <select name="bakim_suresi" value={formData.bakim_suresi} onChange={handleChange}>
          <option value="az">Az (haftada 15dk)</option>
          <option value="orta">Orta (haftada 30dk)</option>
          <option value="fazla">Fazla (haftada 1 saat+)</option>
        </select>
      </div>

      <div className="soru">
        <label>🐾 Evcil hayvan var mı?</label>
        <select name="evcil_hayvan" value={formData.evcil_hayvan} onChange={handleChange}>
          <option value="hayir">Hayır</option>
          <option value="evet">Evet</option>
        </select>
      </div>

      <div className="soru">
        <label>👶 Bebek/çocuk var mı?</label>
        <select name="bebek_cocuk" value={formData.bebek_cocuk} onChange={handleChange}>
          <option value="hayir">Hayır</option>
          <option value="evet">Evet</option>
        </select>
      </div>

      <div className="soru">
        <label>🧑‍🌾 Bitki bakım deneyimi</label>
        <select name="deneyim" value={formData.deneyim} onChange={handleChange}>
          <option value="baslangic">Başlangıç</option>
          <option value="orta">Orta</option>
          <option value="ileri">İleri</option>
        </select>
      </div>

      <div className="soru">
        <label>🌸 Çiçek açan bitki istiyor musunuz?</label>
        <select name="cicek" value={formData.cicek} onChange={handleChange}>
          <option value="evet">Evet</option>
          <option value="hayir">Hayır</option>
        </select>
      </div>

      <div className="soru">
        <label>💦 Sulama alışkanlığınız</label>
        <select name="sulama" value={formData.sulama} onChange={handleChange}>
          <option value="seyrek">Seyrek (unutkanım)</option>
          <option value="orta">Orta (haftada 1-2 kez)</option>
          <option value="sik">Sık (düzenli severim)</option>
        </select>
      </div>

      <div className="soru">
        <label>🧽 Bakım zorluğu tercihi</label>
        <select name="bakim_zorlugu" value={formData.bakim_zorlugu} onChange={handleChange}>
          <option value="kolay">Kolay bakım</option>
          <option value="orta">Orta</option>
          <option value="zor">Zor olsa da severim</option>
        </select>
      </div>

      <div className="soru">
        <label>🌬️ Hava temizleme beklentisi</label>
        <select name="hava_temizleme" value={formData.hava_temizleme} onChange={handleChange}>
          <option value="evet">Evet, hava temizlesin</option>
          <option value="hayir">Önemli değil</option>
        </select>
      </div>

      <div className="soru">
        <label>💰 Bütçe durumu</label>
        <select name="butce" value={formData.butce} onChange={handleChange}>
          <option value="dusuk">Düşük (50-150 TL)</option>
          <option value="orta">Orta (150-300 TL)</option>
          <option value="yuksek">Yüksek (300 TL üzeri)</option>
        </select>
      </div>

      <button type="submit">🌿 Bana Bitki Öner 🌿</button>
    </form>
  );
}