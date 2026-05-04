import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export function ContactSection() {
  const [form, setForm] = useState({
    nama: "",
    email: "",
    telepon: "",
    pesan: "",
  });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    toast.success("Pesan terkirim! Kami akan menghubungi Anda segera.");
    setForm({ nama: "", email: "", telepon: "", pesan: "" });
  };

  const contactDetails = [
    {
      icon: (
        <svg
          aria-hidden="true"
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
      label: "Alamat",
      value: "Jl. Pendidikan No. 45, Jakarta Selatan, DKI Jakarta 12345",
    },
    {
      icon: (
        <svg
          aria-hidden="true"
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      ),
      label: "Telepon",
      value: "(021) 555-7890",
    },
    {
      icon: (
        <svg
          aria-hidden="true"
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      label: "Email",
      value: "info@sekolahcitabangsa.sch.id",
    },
    {
      icon: (
        <svg
          aria-hidden="true"
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      label: "Jam Operasional",
      value: "Senin–Jumat: 07.00–16.00 WIB",
    },
  ];

  return (
    <section
      id="kontak"
      className="bg-background py-20 lg:py-28"
      data-ocid="kontak.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-medium text-sm tracking-widest uppercase mb-3">
            Hubungi Kami
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            Mari Terhubung
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Kami senang mendengar dari Anda. Kirimkan pertanyaan, pendaftaran,
            atau saran melalui formulir di bawah ini.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="rounded-2xl overflow-hidden shadow-warm border border-border">
              <div className="gradient-primary p-8 text-primary-foreground">
                <h3 className="font-display text-2xl font-bold mb-2">
                  Sekolah Cita Bangsa
                </h3>
                <p className="text-primary-foreground/80 text-sm">
                  Bergabunglah bersama ribuan keluarga yang telah mempercayakan
                  pendidikan anak mereka kepada kami.
                </p>
              </div>
              <div className="p-6 bg-card space-y-5">
                {contactDetails.map((detail) => (
                  <div key={detail.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      {detail.icon}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        {detail.label}
                      </p>
                      <p className="text-sm font-medium text-foreground mt-0.5">
                        {detail.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-card border border-border p-8 shadow-warm space-y-5"
              data-ocid="kontak.form"
            >
              <h3 className="font-display text-xl font-semibold text-foreground">
                Kirim Pesan
              </h3>

              <div className="space-y-2">
                <Label
                  htmlFor="nama"
                  className="text-sm font-medium text-foreground"
                >
                  Nama Lengkap
                </Label>
                <Input
                  id="nama"
                  placeholder="Masukkan nama lengkap Anda"
                  value={form.nama}
                  onChange={(e) => setForm({ ...form, nama: e.target.value })}
                  required
                  className="bg-background border-input"
                  data-ocid="kontak.nama_input"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="email"
                    className="text-sm font-medium text-foreground"
                  >
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="nama@email.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    required
                    className="bg-background border-input"
                    data-ocid="kontak.email_input"
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="telepon"
                    className="text-sm font-medium text-foreground"
                  >
                    No. Telepon
                  </Label>
                  <Input
                    id="telepon"
                    type="tel"
                    placeholder="08xx-xxxx-xxxx"
                    value={form.telepon}
                    onChange={(e) =>
                      setForm({ ...form, telepon: e.target.value })
                    }
                    className="bg-background border-input"
                    data-ocid="kontak.telepon_input"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="pesan"
                  className="text-sm font-medium text-foreground"
                >
                  Pesan
                </Label>
                <Textarea
                  id="pesan"
                  placeholder="Tuliskan pertanyaan atau kebutuhan Anda..."
                  rows={4}
                  value={form.pesan}
                  onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                  required
                  className="bg-background border-input resize-none"
                  data-ocid="kontak.pesan_textarea"
                />
              </div>

              <Button
                type="submit"
                disabled={sending}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth"
                data-ocid="kontak.submit_button"
              >
                {sending ? "Mengirim..." : "Kirim Pesan"}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
