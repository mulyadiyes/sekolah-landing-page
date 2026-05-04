import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

export function HeroSection() {
  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="beranda"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-school.dim_1600x900.jpg"
          alt="Kampus Sekolah Cita Bangsa"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/30 via-transparent to-foreground/60" />
      </div>

      {/* Fade to background at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background/80 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 border border-accent/40 text-accent-foreground text-sm font-medium mb-6 backdrop-blur-sm">
            🌱 Mendidik Generasi Penerus Bangsa
          </span>
        </motion.div>

        <motion.h1
          className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
        >
          Menumbuhkan Potensi, <span className="text-chart-3">Membangun</span>{" "}
          Masa Depan
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-primary-foreground/85 max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
          Sekolah Cita Bangsa berkomitmen memberikan pendidikan berkualitas
          dengan pendekatan karakter dan inovasi untuk generasi penerus
          Indonesia.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
        >
          <Button
            size="lg"
            onClick={() => handleScroll("#program")}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-elevated text-base px-8 py-6 transition-smooth"
            data-ocid="hero.daftar_button"
          >
            Daftar Sekarang
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => handleScroll("#tentang")}
            className="border-primary-foreground/60 text-primary-foreground bg-primary-foreground/10 hover:bg-primary-foreground/20 backdrop-blur-sm text-base px-8 py-6 transition-smooth"
            data-ocid="hero.tentang_button"
          >
            Pelajari Lebih Lanjut
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          {[
            { value: "25+", label: "Tahun Pengalaman" },
            { value: "2.400+", label: "Lulusan Berprestasi" },
            { value: "98%", label: "Tingkat Kelulusan" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-2xl sm:text-3xl font-bold text-primary-foreground">
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-primary-foreground/75 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{
          repeat: Number.POSITIVE_INFINITY,
          duration: 2,
          ease: "easeInOut",
        }}
      >
        <div className="w-6 h-10 border-2 border-primary-foreground/60 rounded-full flex items-start justify-center pt-1.5">
          <div className="w-1.5 h-2 rounded-full bg-primary-foreground/60" />
        </div>
      </motion.div>
    </section>
  );
}
