import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";

export function AboutSection() {
  const milestones = [
    { year: "1999", label: "Didirikan" },
    { year: "2007", label: "Akreditasi A" },
    { year: "2015", label: "Sekolah Rujukan Nasional" },
    { year: "2023", label: "Sekolah Penggerak" },
  ];

  return (
    <section
      id="tentang"
      className="bg-background py-20 lg:py-28"
      data-ocid="tentang.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <img
                src="/assets/generated/hero-school.dim_1600x900.jpg"
                alt="Suasana belajar di Sekolah Cita Bangsa"
                className="w-full h-80 lg:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex gap-3 flex-wrap">
                  <Badge className="bg-primary/90 text-primary-foreground border-0">
                    Akreditasi A
                  </Badge>
                  <Badge className="bg-accent/90 text-accent-foreground border-0">
                    Sekolah Penggerak
                  </Badge>
                  <Badge className="bg-card/90 text-foreground border-0">
                    Sekolah Rujukan Nasional
                  </Badge>
                </div>
              </div>
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-card rounded-xl p-5 shadow-elevated border border-border max-w-[200px]">
              <p className="font-display text-3xl font-bold text-primary">
                25+
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Tahun mendidik generasi terbaik Indonesia
              </p>
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div>
              <p className="text-primary font-medium text-sm tracking-widest uppercase mb-3">
                Tentang Kami
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
                Membangun Generasi Unggul dengan Pendidikan Berkarakter
              </h2>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              Sekolah Cita Bangsa berdiri sejak tahun 1999 dengan visi
              menciptakan generasi penerus bangsa yang cerdas, berkarakter, dan
              siap menghadapi tantangan global. Kami percaya bahwa pendidikan
              terbaik adalah yang menyeimbangkan ilmu pengetahuan dengan
              nilai-nilai moral dan budaya bangsa.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Dengan lebih dari 80 tenaga pengajar berpengalaman dan fasilitas
              modern, kami menciptakan lingkungan belajar yang mendukung setiap
              anak untuk berkembang sesuai potensi terbaiknya.
            </p>

            {/* Mission pillars */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                {
                  icon: "📚",
                  title: "Kurikulum Inovatif",
                  desc: "Kurikulum Merdeka Belajar",
                },
                {
                  icon: "🌱",
                  title: "Pendidikan Karakter",
                  desc: "Nilai Pancasila & Budaya",
                },
                {
                  icon: "🏆",
                  title: "Prestasi Unggul",
                  desc: "Olimpiade & Kompetisi",
                },
                {
                  icon: "🤝",
                  title: "Komunitas Erat",
                  desc: "Kolaborasi orang tua & guru",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 p-4 rounded-xl bg-muted/60 hover:bg-muted transition-smooth"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <p className="font-semibold text-sm text-foreground">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <motion.div
          className="mt-20 pt-12 border-t border-border"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-center text-sm text-muted-foreground uppercase tracking-widest mb-10">
            Perjalanan Kami
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center mx-auto mb-3">
                  <span className="font-display font-bold text-primary text-sm">
                    {m.year}
                  </span>
                </div>
                <p className="text-sm font-medium text-foreground">{m.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
