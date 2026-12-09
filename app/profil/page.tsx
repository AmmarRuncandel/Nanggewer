import { CheckCircle2, Compass, Users, Building2, Image as ImageIcon } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import {
  villageInfo,
  officials,
  institutions,
  tourismItems,
  galleryImages,
} from "../data/desa";

export default function ProfilPage() {
  return (
    <div>
      <PageHeader
        title={`Profil ${villageInfo.name}`}
        description={`Mengenal sejarah, visi misi pembangunan, susunan perangkat pemerintahan, lembaga kemasyarakatan, serta potensi alam ${villageInfo.name}.`}
      />

      <section id="sambutan" className="scroll-mt-24 py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 rounded-3xl overflow-hidden glass-card">
            <div className="aspect-[4/4]">
              <img
                src={villageInfo.kades.photo}
                alt={villageInfo.kades.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-5 border-t border-white/10">
              <p className="font-bold text-white">{villageInfo.kades.name}</p>
              <p className="text-xs text-secondary mt-0.5">
                {villageInfo.kades.role} ({villageInfo.kades.period})
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Sambutan & Selayang Pandang
              </h2>
              <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                {villageInfo.kades.message}
              </p>
            </div>

            <div className="glass-card rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-bold text-white">
                Sejarah Singkat Desa Nanggewer
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Desa Nanggewer berdiri sebagai wilayah agraris subur di kawasan
                perbukitan selatan Tasikmalaya. Nama “Nanggewer” berakar dari
                tradisi lisan masyarakat Sunda setempat yang menggambarkan
                kawasan perbukitan hijau yang asri dengan sumber mata air jernih
                penghidup lahan persawahan.
              </p>
              <p className="text-sm text-muted leading-relaxed">
                Kini, Desa Nanggewer terbagi menjadi 5 dusun (Sukamaju,
                Nanggewer Tengah, Cikadu, Pasir Salam, dan Bojong Koneng) dengan
                semangat gotong royong yang terus dipadukan bersama inovasi
                pelayanan publik berbasis digital.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="visi-misi"
        className="scroll-mt-24 py-14 border-y border-white/10 bg-primary/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 rounded-3xl bg-primary/45 border border-secondary/35 p-7 flex flex-col justify-center">
            <span className="text-xs font-semibold text-secondary">
              Visi Desa 2022–2028
            </span>
            <p className="mt-3 text-lg sm:text-xl font-bold text-white leading-relaxed">
              “{villageInfo.vision}”
            </p>
          </div>
          <div className="lg:col-span-7 glass-card rounded-3xl p-7">
            <h2 className="text-xl font-bold text-white mb-4">
              Misi Pembangunan Desa
            </h2>
            <ul className="space-y-3">
              {villageInfo.missions.map((mission, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-white/90 leading-relaxed"
                >
                  <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
                  <span>{mission}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="sotk" className="scroll-mt-24 py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <h2 className="text-2xl font-bold text-white inline-flex items-center gap-2">
              <Users className="h-6 w-6 text-secondary" />
              Perangkat Desa & SOTK
            </h2>
            <p className="mt-2 text-sm text-muted">
              Susunan Organisasi dan Tata Kerja Pemerintah {villageInfo.name}.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {officials.map((person) => (
                <div
                  key={person.name}
                  className="glass-card rounded-2xl p-4 flex items-center gap-4"
                >
                  <img
                    src={person.photo}
                    alt={person.name}
                    className="h-16 w-16 sm:h-20 sm:w-20 rounded-xl object-cover shrink-0 border border-white/15"
                  />
                  <div className="min-w-0">
                    <span className="text-xs font-semibold text-secondary">
                      {person.role}
                    </span>
                    <h3 className="mt-0.5 font-bold text-white truncate">
                      {person.name}
                    </h3>
                    <p className="text-xs text-muted mt-0.5">
                      {person.nipOrPeriod}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white inline-flex items-center gap-2 mb-6">
              <Building2 className="h-5 w-5 text-secondary" />
              Lembaga Kemasyarakatan Desa
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {institutions.map((inst) => (
                <div
                  key={inst.abbr}
                  className="glass-card rounded-2xl p-5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-secondary/20 border border-secondary/40 px-2.5 py-0.5 text-xs font-bold text-secondary">
                      {inst.abbr}
                    </span>
                    <span className="text-xs text-muted">{inst.members}</span>
                  </div>
                  <h4 className="font-bold text-white">{inst.name}</h4>
                  <p className="text-xs text-secondary font-medium">
                    Ketua: {inst.chair}
                  </p>
                  <p className="text-xs text-muted leading-relaxed">
                    {inst.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="potensi"
        className="scroll-mt-24 py-14 border-t border-white/10 bg-primary/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <h2 className="text-2xl font-bold text-white inline-flex items-center gap-2 mb-6">
              <Compass className="h-6 w-6 text-secondary" />
              Potensi Wisata & Pertanian
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {tourismItems.map((spot) => (
                <div
                  key={spot.id}
                  className="glass-card rounded-2xl overflow-hidden"
                >
                  <div className="aspect-[16/10]">
                    <img
                      src={spot.image}
                      alt={spot.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-semibold text-secondary">
                      {spot.category} • {spot.location}
                    </span>
                    <h3 className="mt-1 font-bold text-white">{spot.name}</h3>
                    <p className="mt-2 text-xs text-muted leading-relaxed">
                      {spot.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white inline-flex items-center gap-2 mb-6">
              <ImageIcon className="h-6 w-6 text-secondary" />
              Galeri Kegiatan & Alam Desa
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {galleryImages.map((img) => (
                <figure
                  key={img.title}
                  className="group glass-card rounded-2xl overflow-hidden"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={img.url}
                      alt={img.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-4">
                    <span className="text-[11px] font-semibold text-secondary">
                      {img.category}
                    </span>
                    <p className="text-sm font-semibold text-white mt-0.5">
                      {img.title}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
