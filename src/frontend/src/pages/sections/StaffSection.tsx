import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { Staff } from "@/types";
import { motion } from "motion/react";

const staff: Staff[] = [
  {
    id: "kepala-sekolah",
    name: "Dr. Hj. Siti Rahayu, M.Pd.",
    role: "Kepala Sekolah",
    photoUrl: "",
    bio: "Doktor Ilmu Pendidikan dari Universitas Indonesia dengan 20 tahun pengalaman memimpin sekolah unggulan. Pelopor program Sekolah Penggerak di Jakarta Selatan.",
  },
  {
    id: "wakil-kurikulum",
    name: "Bapak Arif Santoso, S.Pd., M.M.",
    role: "Wakil Kepala Bidang Kurikulum",
    photoUrl: "",
    bio: "Ahli pengembangan kurikulum Merdeka Belajar. Membimbing lebih dari 200 siswa meraih medali olimpiade sains nasional selama kariernya.",
  },
  {
    id: "wakil-kesiswaan",
    name: "Ibu Dewi Lestari, S.Psi., M.Pd.",
    role: "Wakil Kepala Bidang Kesiswaan",
    photoUrl: "",
    bio: "Psikolog pendidikan bersertifikat yang berdedikasi pada pengembangan karakter dan kesejahteraan mental siswa. Pencetus program mentoring siswa unggulan.",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("");

export function StaffSection() {
  return (
    <section
      id="pimpinan"
      className="bg-background py-20 lg:py-28"
      data-ocid="pimpinan.section"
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
            Tim Kami
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            Kenali Pimpinan Kami
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Dipimpin oleh para pendidik berpengalaman dan berdedikasi yang
            berkomitmen mewujudkan visi pendidikan terbaik untuk generasi
            Indonesia.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {staff.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              data-ocid={`pimpinan.item.${i + 1}`}
            >
              <Card className="p-6 bg-card border-border hover:shadow-elevated transition-smooth text-center">
                <div className="relative mx-auto w-24 h-24 mb-5">
                  <div className="w-24 h-24 rounded-full gradient-primary flex items-center justify-center shadow-warm">
                    <span className="font-display text-2xl font-bold text-primary-foreground">
                      {initials(member.name)}
                    </span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-accent flex items-center justify-center border-2 border-card">
                    <span className="text-accent-foreground text-xs">✓</span>
                  </div>
                </div>

                <h3 className="font-display font-semibold text-foreground text-lg leading-snug">
                  {member.name}
                </h3>
                <Badge
                  variant="outline"
                  className="mt-2 mb-4 border-primary/30 text-primary bg-primary/5 font-normal text-xs"
                >
                  {member.role}
                </Badge>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {member.bio}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
