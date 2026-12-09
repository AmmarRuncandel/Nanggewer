import { FileCheck2, Hammer, Landmark, CheckCircle2 } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import {
  apbdesSummary,
  developmentProjects,
  legalProducts,
  formatRupiah,
  villageInfo,
} from "../data/desa";

export default function TransparansiPage() {
  const incomes = apbdesSummary.items.filter((i) => i.category === "Pendapatan");
  const spendings = apbdesSummary.items.filter((i) => i.category === "Belanja");

  return (
    <div>
      <PageHeader
        title={`Transparansi Publik & APBDes ${apbdesSummary.year}`}
        description={`Keterbukaan pengelolaan keuangan ${villageInfo.name}, progres pembangunan infrastruktur desa, serta produk hukum yang berlaku.`}
      />

      <section className="py-12 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-3xl bg-primary/50 border border-white/15 backdrop-blur-lg p-6">
            <span className="text-xs text-white/80">Total Pendapatan Desa</span>
            <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-white font-mono">
              {formatRupiah(apbdesSummary.totalIncome)}
            </p>
            <span className="mt-2 inline-block text-xs text-secondary">
              Tahun Anggaran {apbdesSummary.year}
            </span>
          </div>
          <div className="glass-card rounded-3xl p-6">
            <span className="text-xs text-muted">Total Rencana Belanja</span>
            <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-white font-mono">
              {formatRupiah(apbdesSummary.totalSpending)}
            </p>
            <span className="mt-2 inline-block text-xs text-muted">
              5 Bidang Prioritas Desa
            </span>
          </div>
          <div className="rounded-3xl bg-secondary/15 border border-secondary/35 backdrop-blur-lg p-6">
            <span className="text-xs text-white/85">Realisasi Penyerapan</span>
            <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-secondary font-mono">
              {apbdesSummary.realizedPercent}%
            </p>
            <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-secondary">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Laporan Semester II
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-card rounded-3xl p-6">
            <h2 className="text-lg font-bold text-white inline-flex items-center gap-2 mb-6">
              <Landmark className="h-5 w-5 text-secondary" />
              Rincian Pendapatan Desa
            </h2>
            <div className="space-y-5">
              {incomes.map((item) => {
                const pct = Math.round((item.realized / item.budget) * 100);
                return (
                  <div key={item.label} className="space-y-1.5">
                    <div className="flex justify-between text-xs sm:text-sm gap-2">
                      <span className="font-medium text-white/90">
                        {item.label}
                      </span>
                      <span className="font-mono font-semibold text-secondary shrink-0">
                        {pct}%
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary-light"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 text-[11px] text-muted font-mono">
                      <span>Realisasi: {formatRupiah(item.realized)}</span>
                      <span>Pagu: {formatRupiah(item.budget)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6">
            <h2 className="text-lg font-bold text-white inline-flex items-center gap-2 mb-6">
              <Landmark className="h-5 w-5 text-secondary" />
              Rincian Belanja Desa
            </h2>
            <div className="space-y-5">
              {spendings.map((item) => {
                const pct = Math.round((item.realized / item.budget) * 100);
                return (
                  <div key={item.label} className="space-y-1.5">
                    <div className="flex justify-between text-xs sm:text-sm gap-2">
                      <span className="font-medium text-white/90">
                        {item.label}
                      </span>
                      <span className="font-mono font-semibold text-secondary shrink-0">
                        {pct}%
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-secondary"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 text-[11px] text-muted font-mono">
                      <span>Realisasi: {formatRupiah(item.realized)}</span>
                      <span>Pagu: {formatRupiah(item.budget)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white inline-flex items-center gap-2 mb-6">
            <Hammer className="h-6 w-6 text-secondary" />
            Realisasi Pembangunan Infrastruktur {apbdesSummary.year}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {developmentProjects.map((proj) => (
              <div
                key={proj.id}
                className="glass-card rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10]">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span
                      className={`inline-block rounded-full px-3 py-0.5 text-xs font-bold ${
                        proj.status === "Selesai"
                          ? "bg-primary text-white"
                          : "bg-secondary text-[#0c2207]"
                      }`}
                    >
                      {proj.status} ({proj.progress}%)
                    </span>
                    <h3 className="mt-2 font-bold text-white leading-snug">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-muted mt-1">{proj.location}</p>
                  </div>
                  <div className="space-y-2 pt-3 border-t border-white/10">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted">Anggaran</span>
                      <span className="font-mono font-bold text-secondary">
                        {proj.budget}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-secondary"
                        style={{ width: `${proj.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          id="produk-hukum"
          className="scroll-mt-24 glass-card rounded-3xl overflow-hidden"
        >
          <div className="p-6 border-b border-white/10 flex items-center gap-2">
            <FileCheck2 className="h-5 w-5 text-secondary" />
            <h2 className="text-lg font-bold text-white">
              Produk Hukum & Peraturan Desa
            </h2>
          </div>
          <div className="divide-y divide-white/10">
            {legalProducts.map((doc) => (
              <div
                key={doc.no}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/5"
              >
                <div>
                  <span className="text-xs font-semibold text-secondary">
                    {doc.category}
                  </span>
                  <h3 className="mt-1 font-bold text-white text-sm sm:text-base">
                    {doc.no} — {doc.title}
                  </h3>
                </div>
                <span className="text-xs text-muted font-mono shrink-0">
                  {doc.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
