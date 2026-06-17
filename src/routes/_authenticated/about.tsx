import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/mindmate/AppShell";
import { GlassCard } from "@/components/mindmate/GlassCard";
import { Book, Video, Sparkles, Music, BarChart3, BadgeCheck, Trophy, MessageCircleHeart } from "lucide-react";

export const Route = createFileRoute("/_authenticated/about")({
  head: () => ({ meta: [{ title: "Academic Context — MindMate Academy" }] }),
  component: About,
});

function About() {
  return (
    <AppShell title="Konteks Akademik Project" subtitle="MindMate Academy — Sistem Informasi Multimedia berbasis AI">
      <div className="grid gap-5 lg:grid-cols-3">
        <GlassCard className="lg:col-span-3">
          <p className="text-sm leading-relaxed text-muted-foreground">
            MindMate Academy merupakan project mata kuliah Sistem Informasi Multimedia yang dirancang sebagai sistem pendamping akademik berbasis AI. Sistem ini menggabungkan elemen multimedia, interaksi pengguna, visualisasi data, edukasi singkat, kuis skenario, gamification, dan rujukan bantuan.
          </p>
        </GlassCard>

        <GlassCard>
          <h3 className="font-semibold">1. Identitas Sistem</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><span className="text-muted-foreground">Nama:</span> MindMate Academy</li>
            <li><span className="text-muted-foreground">Jenis:</span> Sistem Informasi Multimedia berbasis AI</li>
            <li><span className="text-muted-foreground">Target pengguna:</span> Mahasiswa</li>
            <li><span className="text-muted-foreground">Fokus:</span> deteksi dini burnout akademik, edukasi mental health, refleksi emosi, kuis skenario, gamification, dan rujukan bantuan</li>
          </ul>
        </GlassCard>

        <GlassCard className="lg:col-span-2">
          <h3 className="font-semibold">2. Permasalahan</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {[
              "Burnout akademik sering tidak dikenali sejak awal",
              "Akses bantuan formal masih rendah",
              "Stigma membuat mahasiswa menahan cerita",
              "Media edukasi mental health masih banyak yang satu arah",
              "Belum banyak sistem yang menggabungkan AI companion, multimedia learning, mood tracker, dan referral support",
            ].map((p, i) => (
              <div key={i} className="rounded-2xl border border-border/60 bg-secondary/40 p-3 text-sm">{p}</div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-3">
          <h3 className="font-semibold">3. Solusi</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            MindMate Academy menyediakan ruang awal yang aman dan interaktif melalui daily check-in, AI academic companion, micro learning module, scenario-based quiz, mood tracker, achievement system, dan help referral.
          </p>
        </GlassCard>

        <GlassCard className="lg:col-span-3">
          <h3 className="font-semibold">4. Elemen Multimedia</h3>
          <div className="mt-4 grid gap-3 grid-cols-2 sm:grid-cols-4">
            {[
              { l: "Teks edukasi", i: Book }, { l: "Video pendek", i: Video },
              { l: "Animasi 2D", i: Sparkles }, { l: "Audio breathing", i: Music },
              { l: "Grafik interaktif", i: BarChart3 }, { l: "Kuis skenario", i: BadgeCheck },
              { l: "Badge gamification", i: Trophy }, { l: "Chat companion", i: MessageCircleHeart },
            ].map((it, i) => (
              <div key={i} className="rounded-2xl border border-border/60 p-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ background: "var(--gradient-lavender)" }}><it.i className="h-5 w-5" /></div>
                <div className="mt-2 text-sm font-medium">{it.l}</div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-3">
          <h3 className="font-semibold">5. Alur Sistem</h3>
          <ol className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {[
              "User melakukan daily check-in",
              "Sistem membaca input mood, tidur, energi, tugas, dan tekanan deadline",
              "Sistem menampilkan skor sinyal awal burnout",
              "Sistem memberi rekomendasi modul dan coping activity",
              "User berdialog dengan AI companion",
              "User menyelesaikan kuis dan modul",
              "Sistem menampilkan mood trend, progress, dan badge",
              "Jika risiko meningkat, sistem mengarahkan ke bantuan manusia",
            ].map((s, i) => (
              <li key={i} className="rounded-2xl border border-border/60 p-4 text-sm">
                <div className="mb-2 grid h-8 w-8 place-items-center rounded-lg text-xs font-bold text-white" style={{ background: "var(--gradient-card)" }}>{i + 1}</div>
                {s}
              </li>
            ))}
          </ol>
        </GlassCard>

        <GlassCard className="lg:col-span-3">
          <h3 className="font-semibold">6. Batasan Etis</h3>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            <li>• Tidak memberi diagnosis</li>
            <li>• Tidak menggantikan psikolog</li>
            <li>• Tidak menyimpan data medis nyata</li>
            <li>• Tidak membuat klaim penyembuhan</li>
            <li className="sm:col-span-2">• Mengutamakan rujukan bantuan manusia saat risiko meningkat</li>
          </ul>
        </GlassCard>
      </div>
    </AppShell>
  );
}