import { Users, Home, Vote, Map } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { populationStats, villageInfo } from "../data/desa";

export default function PendudukPage() {
  const malePct = ((populationStats.male / populationStats.total) * 100).toFixed(1);
  const femalePct = ((populationStats.female / populationStats.total) * 100).toFixed(1);

  return (
    <div>
      <PageHeader
        title={`Data Kependudukan ${villageInfo.name}`}
        description="Statistik demografi warga berdasarkan jenis kelamin, kelompok umur, tingkat pendidikan, mata pencaharian, serta sebaran wilayah dusun."
      />

      <section className="py-12 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-muted text-xs">
              <span>Total Penduduk</span>
              <Users className="h-4 w-4 text-secondary" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-secondary font-mono">
              {populationStats.total.toLocaleString("id-ID")}
            </p>
            <p className="mt-1 text-xs text-muted">Jiwa terdaftar aktif</p>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-muted text-xs">
              <span>Kepala Keluarga</span>
              <Home className="h-4 w-4 text-secondary" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-white font-mono">
              {populationStats.families.toLocaleString("id-ID")}
            </p>
            <p className="mt-1 text-xs text-muted">Kartu Keluarga (KK)</p>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-muted text-xs">
              <span>Data Pemilih Tetap</span>
              <Vote className="h-4 w-4 text-secondary" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-white font-mono">
              {populationStats.voters.toLocaleString("id-ID")}
            </p>
            <p className="mt-1 text-xs text-muted">Wajib pilih usia 17+</p>
          </div>
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between text-muted text-xs">
              <span>Wilayah Administratif</span>
              <Map className="h-4 w-4 text-secondary" />
            </div>
            <p className="mt-2 text-3xl font-extrabold text-white font-mono">
              {villageInfo.areaSummary.hamlets} Dusun
            </p>
            <p className="mt-1 text-xs text-muted">
              {villageInfo.areaSummary.rw} RW / {villageInfo.areaSummary.rt} RT
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 glass-card rounded-3xl p-6">
            <h2 className="text-lg font-bold text-white">
              Komposisi Jenis Kelamin
            </h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-primary/45 border border-white/15 p-4 flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold text-white/80">
                    Laki-laki
                  </span>
                  <p className="text-2xl font-bold text-white font-mono">
                    {populationStats.male.toLocaleString("id-ID")}
                  </p>
                </div>
                <span className="rounded-full bg-primary text-white border border-white/20 px-3 py-1 text-xs font-bold font-mono shrink-0">
                  {malePct}%
                </span>
              </div>
              <div className="rounded-2xl bg-secondary/15 border border-secondary/35 p-4 flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold text-secondary">
                    Perempuan
                  </span>
                  <p className="text-2xl font-bold text-white font-mono">
                    {populationStats.female.toLocaleString("id-ID")}
                  </p>
                </div>
                <span className="rounded-full bg-secondary text-[#0c2207] px-3 py-1 text-xs font-bold font-mono shrink-0">
                  {femalePct}%
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 glass-card rounded-3xl p-6">
            <h2 className="text-lg font-bold text-white mb-5">
              Distribusi Kelompok Umur
            </h2>
            <div className="space-y-4">
              {populationStats.byAge.map((item) => (
                <div key={item.group} className="space-y-1.5">
                  <div className="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-medium text-white/90">
                      {item.group}
                    </span>
                    <span className="font-mono font-semibold text-secondary">
                      {item.count.toLocaleString("id-ID")} jiwa ({item.percent}%)
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary-light to-secondary"
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card rounded-3xl p-6">
            <h2 className="text-lg font-bold text-white mb-5">
              Pendidikan Dalam KK
            </h2>
            <div className="space-y-3.5">
              {populationStats.byEducation.map((edu) => {
                const pct = Math.round(
                  (edu.count / populationStats.total) * 100
                );
                return (
                  <div key={edu.level} className="space-y-1">
                    <div className="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
                      <span className="text-white/90">{edu.level}</span>
                      <span className="font-mono text-muted">
                        {edu.count.toLocaleString("id-ID")} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-secondary"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6">
            <h2 className="text-lg font-bold text-white mb-5">
              Mata Pencaharian / Pekerjaan
            </h2>
            <div className="space-y-3.5">
              {populationStats.byOccupation.map((occ) => {
                const pct = Math.round(
                  (occ.count / populationStats.total) * 100
                );
                return (
                  <div key={occ.job} className="space-y-1">
                    <div className="flex flex-wrap justify-between gap-2 text-xs sm:text-sm">
                      <span className="text-white/90">{occ.job}</span>
                      <span className="font-mono text-muted">
                        {occ.count.toLocaleString("id-ID")} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary-light"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="glass-card rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-white/10">
            <h2 className="text-lg font-bold text-white">
              Sebaran Penduduk per Wilayah Dusun
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[520px]">
              <thead className="bg-primary/35 text-secondary text-xs font-semibold">
                <tr>
                  <th className="px-6 py-3.5">Nama Dusun</th>
                  <th className="px-6 py-3.5">Jumlah RW</th>
                  <th className="px-6 py-3.5">Jumlah RT</th>
                  <th className="px-6 py-3.5 text-right">Jumlah Penduduk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {populationStats.byHamlet.map((h) => (
                  <tr key={h.name} className="hover:bg-white/5">
                    <td className="px-6 py-3.5 font-medium text-white">
                      {h.name}
                    </td>
                    <td className="px-6 py-3.5 font-mono text-muted">
                      {h.rw} RW
                    </td>
                    <td className="px-6 py-3.5 font-mono text-muted">
                      {h.rt} RT
                    </td>
                    <td className="px-6 py-3.5 font-mono font-semibold text-secondary text-right">
                      {h.population.toLocaleString("id-ID")} Jiwa
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
