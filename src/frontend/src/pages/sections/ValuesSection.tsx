import { motion } from "motion/react";

const values = [
  {
    icon: "📈",
    title: "Unggul dalam Akademik",
    description:
      "Kami mendorong setiap siswa untuk meraih prestasi terbaik melalui metode pembelajaran yang efektif, inovatif, dan menyenangkan.",
  },
  {
    icon: "⭐",
    title: "Pembentukan Karakter",
    description:
      "Nilai integritas, tanggung jawab, dan empati ditanamkan dalam setiap aspek kehidupan sekolah untuk membentuk pribadi yang kuat.",
  },
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Semangat Komunitas",
    description:
      "Kami percaya bahwa lingkungan belajar terbaik tumbuh dari kolaborasi erat antara sekolah, keluarga, dan komunitas.",
  },
  {
    icon: "🌍",
    title: "Wawasan Global",
    description:
      "Membekali siswa dengan perspektif internasional, kemampuan berbahasa asing, dan kesiapan menghadapi tantangan era global.",
  },
  {
    icon: "💡",
    title: "Inovasi & Kreativitas",
    description:
      "Mendorong pemikiran kreatif dan semangat berinovasi melalui program STEM, seni, dan kewirausahaan sejak dini.",
  },
  {
    icon: "🤲",
    title: "Inklusif & Berkeadilan",
    description:
      "Setiap anak berhak mendapatkan pendidikan terbaik. Kami membuka pintu lebar bagi semua, tanpa terkecuali.",
  },
];

export function ValuesSection() {
  return (
    <section
      className="section-alternate py-20 lg:py-28"
      data-ocid="nilai.section"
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
            Landasan Kami
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground">
            Nilai-Nilai Kami
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Enam pilar yang menjadi landasan pendidikan dan kehidupan sekolah
            kami setiap harinya.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((val, i) => (
            <motion.div
              key={val.title}
              className="flex items-start gap-5 p-6 rounded-2xl bg-card border border-border hover:shadow-warm transition-smooth"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              data-ocid={`nilai.item.${i + 1}`}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <span className="text-xl">{val.icon}</span>
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {val.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {val.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
