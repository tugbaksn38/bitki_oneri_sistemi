import Form from "@/components/Form";

export default function HomePage() {
  return (
    <>
      <h1>🌱 Bitki Öneri Asistanı</h1>
      <p>Birkaç soru ile size en uygun bitkiyi bulalım.</p>
      <Form />
      <div style={{ marginTop: "2rem", fontSize: "0.8rem", textAlign: "center" }}>
        Uzman Sistem | Karar Ağacı + If-Else + Önerme Mantığı
      </div>
    </>
  );
}