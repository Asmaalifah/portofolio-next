
"use client";

import { useState } from "react";
import ProyekCard from "@/components/ProyekCard";
import { Button } from "@/components/ui/button";

const daftarKategori = [
    "Semua",
    "HTML",
    "CSS",
    "Javascript",
    "Next.js",
];

function normalisasiKategori(nilai) {
    return String(nilai).trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}

export default function FilterProyek({ proyek = [] }) {
    const [kategori, setKategori] = useState("Semua");
    const [kata, setKata] = useState("");

    const kataKecil = kata.toLowerCase();

    const hasil = proyek.filter((p) => {
        const kategoriProyek = Array.isArray(p.kategori)
            ? p.kategori.map(normalisasiKategori)
            : String(p.kategori || "")
                .split(",")
                .map(normalisasiKategori);

        const kategoriTombol = normalisasiKategori(kategori);

        const cocokKategori =
            kategori === "Semua" ||
            kategoriProyek.includes(kategoriTombol);

        const judul = String(
            p.judul || p.title || p.nama || p.name || ""
        ).toLowerCase();

        const deskripsi = String(
            p.deskripsi || p.description || ""
        ).toLowerCase();

        const cocokKata =
            judul.includes(kataKecil) ||
            deskripsi.includes(kataKecil);

        return cocokKategori && cocokKata;
    });

    return (
        <div className="mt-8">

            {/* Tombol Kategori */}
            <div className="flex flex-wrap gap-2">
                {daftarKategori.map((k) => (
                    <Button
                        key={k}
                        variant={kategori === k ? "default" : "outline"}
                        onClick={() => setKategori(k)}
                    >
                        {k}
                    </Button>
                ))}
            </div>

            {/* Kotak Cari Proyek */}
            <div className="mt-6">
                <label
                    htmlFor="cari"
                    className="block font-semibold"
                >
                    Cari proyek
                </label>

                <input
                    type="text"
                    id="cari"
                    value={kata}
                    onChange={(e) => setKata(e.target.value)}
                    placeholder="Contoh: interactive digital"
                    className="mt-1 w-full rounded-lg border border-input bg-card p-2 text-foreground md:w-80"
                />

                {kata !== "" && (
                    <Button
                        variant="link"
                        onClick={() => setKata("")}
                        className="mt-2 px-0 text-primary"
                    >
                        Hapus pencarian
                    </Button>
                )}
            </div>

            {/* Jumlah hasil pencarian */}
            <p className="mt-4 text-sm text-muted-foreground">
                Menampilkan {hasil.length} dari {proyek.length} proyek
            </p>

            <p className="mt-4 text-muted-foreground">
                Kategori terpilih: {kategori}
            </p>

            {/* Grid Kartu Proyek */}
            <div className="mt-6 grid gap-6 md:grid-cols-3">
                {hasil.map((item, index) => (
                    <ProyekCard
                        key={item.slug || item.id || index}
                        proyek={item}
                    />
                ))}
            </div>

            {hasil.length === 0 && (
                <p className="mt-6 rounded-xl border border-dashed border-input p-6 text-center text-muted-foreground">
                    Belum ada proyek yang cocok.
                </p>
            )}

        </div>
    );
}
