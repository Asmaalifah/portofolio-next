"use client";

import { useActionState, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import TombolKirim from "@/components/TombolKirim";

export default function FormProyek({ aksi, proyek, teksTombol }) {
    const [state, formAction] = useActionState(aksi, { proyek });
    const [isian, setIsian] = useState(() => ({
        ...proyek,
        fitur: proyek.fitur.join("\n"),
    }));

    return (
        <form action={formAction} className="space-y-4">
            <input type="hidden" name="id" value={proyek.id} />

            <div className="space-y-2">
                <Label htmlFor="judul">Judul</Label>
                <Input
                    id="judul"
                    name="judul"
                    value={isian.judul}
                    onChange={(event) => setIsian({ ...isian, judul: event.target.value })}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="slug">Slug (alamat halaman detail)</Label>
                <Input
                    id="slug"
                    name="slug"
                    placeholder="contoh: buku-tamu"
                    value={isian.slug}
                    onChange={(event) => setIsian({ ...isian, slug: event.target.value })}
                />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor="kategori">Kategori</Label>
                    <Input
                        id="kategori"
                        name="kategori"
                        placeholder="Masukkan kategori proyek"
                        value={isian.kategori}
                        onChange={(event) => setIsian({ ...isian, kategori: event.target.value })}
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="minggu">Dibuat di</Label>
                    <Input
                        id="minggu"
                        name="minggu"
                        placeholder="Contoh: Minggu 13"
                        value={isian.minggu}
                        onChange={(event) => setIsian({ ...isian, minggu: event.target.value })}
                    />
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="deskripsi">Deskripsi singkat</Label>
                <Textarea
                    id="deskripsi"
                    name="deskripsi"
                    rows={2}
                    value={isian.deskripsi}
                    onChange={(event) => setIsian({ ...isian, deskripsi: event.target.value })}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="fitur">Yang saya pelajari (satu poin per baris)</Label>
                <Textarea
                    id="fitur"
                    name="fitur"
                    rows={3}
                    value={isian.fitur}
                    onChange={(event) => setIsian({ ...isian, fitur: event.target.value })}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="gambar_url">Alamat Gambar</Label>
                <Input
                    id="gambar_url"
                    name="gambar_url"
                    placeholder="Contoh: /proyek/proyek-buku-tamu.png"
                    value={isian.gambar_url}
                    onChange={(event) => setIsian({ ...isian, gambar_url: event.target.value })}
                />
            </div>

            <TombolKirim teks={teksTombol} />
            {state.error && (
                <p className="text-sm text-red-600" role="alert">{state.error}</p>
            )}
        </form>
    );
}