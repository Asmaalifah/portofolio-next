import FormPin from "@/components/FormPin";
import FormProyek from "@/components/FormProyek";
import { Card, CardContent } from "@/components/ui/card";
import { sudahMasuk } from "@/lib/pin";
import { tambahProyek } from "@/app/kelola/actions";

export const metadata = {
    title: "Tambah Proyek",
};

const proyekKosong = {
    id: "",
    judul: "",
    slug: "",
    kategori: "",
    minggu: "",
    deskripsi: "",
    fitur: [],
    gambar_url: "",
};

export default async function TambahProyek() {
    if (!(await sudahMasuk())) {
        return (
            <main className="mx-auto w-full max-w-md px-4 py-10">
                <h1 className="text-3xl font-bold text-primary">Tambah Proyek</h1>
                <p className="mt-3 text-muted-foreground">Halaman ini khusus pemilik portofolio.</p>
                <Card className="mt-6">
                    <CardContent>
                        <FormPin />
                    </CardContent>
                </Card>
            </main>
        );
    }

    return (
        <main className="mx-auto w-full max-w-3xl px-4 py-10">
            <h1 className="text-3xl font-bold text-primary">Tambah Proyek</h1>

            <Card className="mt-6">
                <CardContent>
                    <FormProyek aksi={tambahProyek} proyek={proyekKosong} teksTombol="Simpan Proyek" />
                </CardContent>
            </Card>
        </main>
    );
}