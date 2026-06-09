"use client";

import { useState } from "react";

type Status = "ÜRETİMDE" | "BEKLEMEDE" | "DURUŞTA" | "HAZIR";

type Station = {
  id: string;
  status: Status;
  product?: string;
  color?: string;
  customer?: string;
  project?: string;
  producedQty: number;
  totalQty: number;
  producedMeter: number;
  totalMeter: number;
  speed: number;
  estimatedFinish?: string;
  nextJobs: string[];
  note?: string;
};

const stations: Station[] = [
  {
    id: "P01",
    status: "ÜRETİMDE",
    product: "Kutu Profil 50x50x5",
    color: "SARI",
    customer: "YOLYAPI",
    project: "P-3339-D",
    producedQty: 120,
    totalQty: 200,
    producedMeter: 720,
    totalMeter: 1200,
    speed: 12,
    estimatedFinish: "11:45",
    nextJobs: ["U Profil 100x30x6", "Kutu Profil 40x40x4"],
  },
  {
    id: "P02",
    status: "BEKLEMEDE",
    producedQty: 0,
    totalQty: 0,
    producedMeter: 0,
    totalMeter: 0,
    speed: 10,
    note: "İş atanmadı",
    nextJobs: [],
  },
  {
    id: "P03",
    status: "DURUŞTA",
    producedQty: 0,
    totalQty: 0,
    producedMeter: 0,
    totalMeter: 0,
    speed: 9,
    note: "Arıza - bakım bekliyor",
    nextJobs: [],
  },
  {
    id: "P04",
    status: "ÜRETİMDE",
    product: "U Profil 100x30x6",
    color: "GRİ",
    customer: "YOLYAPI",
    project: "P-3433",
    producedQty: 24,
    totalQty: 50,
    producedMeter: 240,
    totalMeter: 500,
    speed: 15,
    estimatedFinish: "11:15",
    nextJobs: ["Kutu Profil 40x40x4"],
  },
  {
    id: "P05",
    status: "ÜRETİMDE",
    product: "Kutu Profil 50x50x5",
    color: "GRİ",
    customer: "TAMEK",
    project: "Merdiven 1",
    producedQty: 120,
    totalQty: 200,
    producedMeter: 980,
    totalMeter: 1640,
    speed: 15,
    estimatedFinish: "11:30",
    nextJobs: ["U Profil 80x40x4"],
  },
  {
    id: "P06",
    status: "BEKLEMEDE",
    producedQty: 0,
    totalQty: 0,
    producedMeter: 0,
    totalMeter: 0,
    speed: 8,
    note: "Malzeme bekliyor",
    nextJobs: [],
  },
  ...Array.from({ length: 16 }, (_, i) => {
    const n = i + 7;
    return {
      id: `P${String(n).padStart(2, "0")}`,
      status: n % 5 === 0 ? "HAZIR" : n % 6 === 0 ? "BEKLEMEDE" : "ÜRETİMDE",
      product: n % 2 === 0 ? "Kutu Profil 40x40x4" : "U Profil 120x40x6",
      color: n % 3 === 0 ? "SARI" : "GRİ",
      customer: n % 2 === 0 ? "YWCT" : "YOLYAPI",
      project: n % 2 === 0 ? "19085 Luxemburg" : "P-3443",
      producedQty: n * 3,
      totalQty: n * 7,
      producedMeter: n * 45,
      totalMeter: n * 90,
      speed: 9 + (n % 6),
      estimatedFinish: "12:10",
      nextJobs: ["Kutu Profil 45x45x5", "U Profil 100x30x6"],
    } as Station;
  }),
];

function statusClass(status: Status) {
  if (status === "ÜRETİMDE") return "border-green-300 bg-green-50 text-green-700";
  if (status === "BEKLEMEDE") return "border-amber-300 bg-amber-50 text-amber-700";
  if (status === "DURUŞTA") return "border-red-300 bg-red-50 text-red-700";
  return "border-slate-300 bg-slate-50 text-slate-600";
}

export default function Home() {
  const [selected, setSelected] = useState<Station>(stations[0]);

  const totalMeter = stations.reduce((sum, s) => sum + s.totalMeter, 0);
  const producedMeter = stations.reduce((sum, s) => sum + s.producedMeter, 0);
  const activeCount = stations.filter((s) => s.status === "ÜRETİMDE").length;

  const progress =
    selected.totalMeter > 0
      ? Math.round((selected.producedMeter / selected.totalMeter) * 100)
      : 0;

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex">
        <aside className="min-h-screen w-64 bg-slate-950 text-white p-6">
          <h1 className="text-3xl font-black tracking-tight">FIBERR</h1>
          <p className="text-xs text-slate-300 mt-1">ÜRETİM YÖNETİM SİSTEMİ</p>

          <nav className="mt-10 space-y-2 text-sm">
            <div className="rounded-xl bg-blue-600 px-4 py-3 font-bold">Dashboard</div>
            <div className="rounded-xl px-4 py-3 text-slate-300">İş Emirleri</div>
            <div className="rounded-xl px-4 py-3 text-slate-300">Üretim</div>
            <div className="rounded-xl px-4 py-3 text-slate-300">Kesim</div>
            <div className="rounded-xl px-4 py-3 text-slate-300">Sevkiyat</div>
            <div className="rounded-xl px-4 py-3 text-slate-300">Raporlar</div>
          </nav>
        </aside>

        <section className="flex-1 p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-black">22 İstasyon Canlı Üretim Panosu</h2>
              <p className="text-sm text-slate-500">Son güncelleme: 08.06.2026 10:30</p>
            </div>

            <button className="rounded-xl bg-blue-600 px-5 py-3 text-white font-bold">
              Yenile
            </button>
          </div>

          <div className="mb-6 grid grid-cols-4 gap-4">
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-xs font-bold text-slate-500">TOPLAM METRE</p>
              <p className="mt-2 text-3xl font-black text-blue-700">{totalMeter} m</p>
            </div>
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-xs font-bold text-slate-500">ÜRETİLEN METRE</p>
              <p className="mt-2 text-3xl font-black text-green-700">{producedMeter} m</p>
            </div>
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-xs font-bold text-slate-500">ÜRETİMDE</p>
              <p className="mt-2 text-3xl font-black text-green-700">{activeCount}</p>
            </div>
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-xs font-bold text-slate-500">TOPLAM İSTASYON</p>
              <p className="mt-2 text-3xl font-black text-slate-800">22</p>
            </div>
          </div>

          <div className="grid grid-cols-[1fr_420px] gap-6">
            <div className="grid grid-cols-4 gap-4">
              {stations.map((s) => {
                const p =
                  s.totalMeter > 0 ? Math.round((s.producedMeter / s.totalMeter) * 100) : 0;

                return (
                  <button
                    key={s.id}
                    onClick={() => setSelected(s)}
                    className={`rounded-2xl border p-4 text-left shadow-sm transition hover:scale-[1.01] ${statusClass(
                      s.status
                    )}`}
                  >
                    <div className="flex justify-between">
                      <h3 className="text-2xl font-black">{s.id}</h3>
                      <span className="rounded-lg bg-white/70 px-2 py-1 text-xs font-black">
                        {s.status}
                      </span>
                    </div>

                    <div className="mt-4 min-h-20">
                      <p className="font-bold text-slate-900">{s.product || s.note}</p>
                      <p className="text-sm text-slate-600">{s.color || "-"}</p>
                    </div>

                    <div className="mt-3 text-sm text-slate-700">
                      <p>
                        Adet: <b>{s.producedQty}</b> / {s.totalQty}
                      </p>
                      <p>
                        Metre: <b>{s.producedMeter}</b> / {s.totalMeter}
                      </p>
                      <p>
                        Hız: <b>{s.speed} m/dk</b>
                      </p>
                      <p>
                        Tahmini Bitiş: <b>{s.estimatedFinish || "-"}</b>
                      </p>
                    </div>

                    <div className="mt-3 h-2 rounded-full bg-white">
                      <div
                        className="h-2 rounded-full bg-green-600"
                        style={{ width: `${p}%` }}
                      />
                    </div>
                    <p className="mt-1 text-right text-xs font-bold">%{p}</p>
                  </button>
                );
              })}
            </div>

            <aside className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black">{selected.id} Detayı</h3>
                <span
                  className={`rounded-lg border px-3 py-1 text-xs font-black ${statusClass(
                    selected.status
                  )}`}
                >
                  {selected.status}
                </span>
              </div>

              <div className="mt-6 rounded-xl border p-4">
                <p className="text-xs font-black text-slate-500">MEVCUT İŞ EMRİ</p>
                <div className="mt-4 space-y-2 text-sm">
                  <p><b>Müşteri:</b> {selected.customer || "-"}</p>
                  <p><b>Proje:</b> {selected.project || "-"}</p>
                  <p><b>Ürün:</b> {selected.product || "-"}</p>
                  <p><b>Renk:</b> {selected.color || "-"}</p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border p-4">
                <p className="text-xs font-black text-slate-500">İLERLEME</p>
                <p className="mt-3 text-5xl font-black text-green-700">%{progress}</p>
                <div className="mt-4 space-y-2 text-sm">
                  <p><b>Üretilen Adet:</b> {selected.producedQty}</p>
                  <p><b>Kalan Adet:</b> {selected.totalQty - selected.producedQty}</p>
                  <p><b>Üretilen Metre:</b> {selected.producedMeter} m</p>
                  <p><b>Kalan Metre:</b> {selected.totalMeter - selected.producedMeter} m</p>
                  <p><b>Makina Hızı:</b> {selected.speed} m/dk</p>
                  <p><b>Tahmini Bitiş:</b> {selected.estimatedFinish || "-"}</p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border p-4">
                <p className="text-xs font-black text-slate-500">SIRADAKİ ÜRÜNLER</p>
                <div className="mt-3 space-y-2">
                  {selected.nextJobs.length === 0 ? (
                    <p className="text-sm text-slate-500">Sırada iş yok.</p>
                  ) : (
                    selected.nextJobs.map((job, i) => (
                      <div key={i} className="rounded-lg bg-slate-100 px-3 py-2 text-sm">
                        {i + 1}. {job}
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <button className="rounded-xl bg-green-600 py-3 text-white font-black">
                  + Üretim Gir
                </button>
                <button className="rounded-xl bg-blue-600 py-3 text-white font-black">
                  Detay Aç
                </button>
                <button className="rounded-xl bg-orange-500 py-3 text-white font-black">
                  Durdur
                </button>
                <button className="rounded-xl bg-slate-800 py-3 text-white font-black">
                  Tamamla
                </button>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}