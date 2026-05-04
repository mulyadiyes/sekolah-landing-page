import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Program } from "@/types";
import { motion } from "motion/react";

const programs: Program[] = [
  {
    id: "tk",
    icon: "🧸",
    title: "Pendidikan Usia Dini (TK)",
    ageRange: "Usia 4–6 tahun",
    description:
      "Program bermain sambil belajar yang dirancang untuk mengembangkan potensi anak usia dini melalui pendekatan holistik yang menyenangkan dan penuh kasih sayang.",
  },
  {
    id: "sd",
    icon: "📖",
    title: "Sekolah Dasar (SD)",
    ageRange: "Kelas 1–6",
    description:
      "Fondasi pendidikan yang kuat dengan Kurikulum Merdeka Belajar, menanamkan cinta baca, kemampuan berpikir kritis, dan pembentukan karakter sejak dini.",
  },
  {
    id: "smp",
    icon: "🔬",
    title: "Sekolah Menengah Pertama (SMP)",
    ageRange: "Kelas 7–9",
    description:
      "Pengembangan akademik mendalam dengan program sains, teknologi, seni, dan olahraga. Mempersiapkan siswa untuk berprestasi di tingkat nasional dan internasional.",
  },
  {
    id: "sma",
    icon: "🎓",
    title: "Sekolah Menengah Atas (SMA)",
    ageRange: "Kelas 10–12",
    description:
      "Program peminatan IPA, IPS, dan Bahasa yang komprehensif dengan bimbingan intensif untuk persiapan SNBP, SNBT, dan jalur masuk perguruan tinggi terbaik.",
  },
];

export function ProgramsSection() {
  const handleDaftar = () => {
    document.querySelector("#kontak")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="program"
      className="section-alternate py-20 lg:py-28"
      data-ocid="program.section"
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
            Program Kami
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            Program Akademik
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Empat jenjang pendidikan terintegrasi yang dirancang untuk menemani
            tumbuh kembang anak dari usia dini hingga siap memasuki perguruan
            tinggi.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, i) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              data-ocid={`program.item.${i + 1}`}
            >
              <Card className="h-full p-6 bg-card border-border hover:shadow-elevated transition-smooth group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-smooth">
                  <span className="text-2xl">{program.icon}</span>
                </div>
                <h3 className="font-display font-semibold text-foreground text-base leading-snug mb-2">
                  {program.title}
                </h3>
                <p className="text-xs font-medium text-primary mb-3 bg-primary/10 inline-block px-2 py-0.5 rounded-full">
                  {program.ageRange}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {program.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <Button
            onClick={handleDaftar}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-warm transition-smooth px-10"
            data-ocid="program.daftar_button"
          >
            Daftar Sekarang
          </Button>
          <p className="text-sm text-muted-foreground mt-3">
            Pendaftaran siswa baru dibuka setiap tahun ajaran
          </p>
        </motion.div>
      </div>
    </section>
  );
}
