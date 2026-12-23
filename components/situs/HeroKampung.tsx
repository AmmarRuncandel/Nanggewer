"use client";

import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Dusun } from "@/lib/data/tipe";
import { angka } from "@/lib/format";

const L = 1440;
const T = 520;
const bulat = (n: number) => Math.round(n * 10) / 10;
const GANTI_MS = 2500;
/** Setelah dipilih sendiri, kampung itu ditahan lebih lama sebelum berganti lagi. */
const TAHAN_MS = 8000;

/** Tepi atas petak sawah: dua gelombang bertumpuk supaya tidak terlihat mekanis. */
function tepi(dasar: number, fase: number, tinggi: number) {
  const titik: string[] = [];
  for (let x = 0; x <= L; x += 24) {
    const y = dasar + Math.sin(x / 230 + fase) * tinggi + Math.sin(x / 97 + fase * 2.3) * tinggi * 0.22;
    titik.push(`${x} ${bulat(y)}`);
  }
  return titik;
}
const petak = (d: number, f: number, t: number) => `M${tepi(d, f, t).join("L")}L${L} ${T}L0 ${T}Z`;
const garis = (d: number, f: number, t: number) => `M${tepi(d, f, t).join("L")}`;

/** Sungai sebagai bidang yang makin lebar ke hilir. */
const sungai = (() => {
  const kiri: string[] = [];
  const kanan: string[] = [];
  for (let y = 92; y <= T; y += 8) {
    const p = (y - 92) / (T - 92);
    const x = 1010 + Math.sin(p * 8.4) * (40 + p * 130) - p * 250;
    const w = 2 + p * p * 46;
    kiri.push(`${bulat(x - w)} ${y}`);
    kanan.unshift(`${bulat(x + w)} ${y}`);
  }
  return `M${[...kiri, ...kanan].join("L")}Z`;
})();

const baris = [
  { dasar: 168, fase: 0.4, tinggi: 15, warna: "#c6d9a0", gelap: false, kiri: "44%", kiriPonsel: "40%" },
  { dasar: 232, fase: 2.1, tinggi: 17, warna: "#9cc073", gelap: false, kiri: "26%", kiriPonsel: "8%" },
  { dasar: 300, fase: 3.6, tinggi: 18, warna: "#639a4d", gelap: false, kiri: "80%", kiriPonsel: "52%" },
  { dasar: 370, fase: 5.2, tinggi: 18, warna: "#37783f", gelap: true, kiri: "16%", kiriPonsel: "5%" },
  { dasar: 444, fase: 0.9, tinggi: 16, warna: "#1f5730", gelap: true, kiri: "72%", kiriPonsel: "32%" },
];

function Identitas({ k, foto }: { k: Dusun; foto: string | null | undefined }) {
  return (
    <>
      {foto && <Image src={foto} alt="" width={104} height={130} className="h-16 w-13 rounded-lg object-cover object-top" />}
      <div className="min-w-0">
        <h2 className="text-xl">Kampung {k.nama}</h2>
        {k.kepala && <p className="mt-1 text-[0.9375rem] leading-snug text-lumut">Kepala kampung: {k.kepala}</p>}
      </div>
    </>
  );
}

function Angka({ nilai }: { nilai: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const dari = useRef(nilai);
  const diam = useReducedMotion();
  // Teks awal ditulis sekali; pembaruan berikutnya dilakukan oleh animasi.
  const [awal] = useState(() => angka(nilai));

  useEffect(() => {
    if (dari.current === nilai) return;
    const gerak = animate(dari.current, nilai, {
      duration: diam ? 0 : 0.5,
      onUpdate: (v) => {
        dari.current = v;
        if (ref.current) ref.current.textContent = angka(Math.round(v));
      },
    });
    return () => gerak.stop();
  }, [nilai, diam]);

  return <span ref={ref}>{awal}</span>;
}

interface Props {
  nama: string;
  motto: string;
  artiMotto: string | null;
  lokasi: string;
  dusun: Dusun[];
  foto: Record<string, string | null>;
}

export function HeroKampung({ nama, motto, artiMotto, lokasi, dusun, foto }: Props) {
  const kampung = dusun.slice(0, baris.length);
  const [pilih, setPilih] = useState(0);
  const [dipilihSendiri, setDipilihSendiri] = useState(false);
  const [ditunjuk, setDitunjuk] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const terlihat = useInView(hero, { amount: 0.3 });
  const diam = useReducedMotion();
  const aktif = kampung[pilih];

  // Berganti sendiri dari petak teratas ke terbawah, selama hero terlihat dan tidak sedang ditunjuk.
  useEffect(() => {
    if (!terlihat || ditunjuk || diam || kampung.length < 2) return;
    const jeda = setTimeout(
      () => {
        setDipilihSendiri(false);
        setPilih((i) => (i + 1) % kampung.length);
      },
      dipilihSendiri ? TAHAN_MS : GANTI_MS,
    );
    return () => clearTimeout(jeda);
  }, [pilih, dipilihSendiri, terlihat, ditunjuk, diam, kampung.length]);

  const pilihSendiri = (i: number) => {
    setPilih(i);
    setDipilihSendiri(true);
  };
  // Kursor atau fokus papan ketik menahan pergantian; sentuhan jari tidak.
  const tahan = {
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setDitunjuk(true),
    onPointerLeave: () => setDitunjuk(false),
    onFocus: (e: React.FocusEvent) => e.target.matches(":focus-visible") && setDitunjuk(true),
    onBlur: () => setDitunjuk(false),
  };
  const luas = aktif
    ? aktif.luas_pemukiman + aktif.luas_sawah + aktif.luas_kebun_hutan + aktif.luas_fasilitas
    : 0;

  // Teks dan kartu boleh menimpa gunung bayangan, tetapi tidak petak kampung yang bergaris.
  return (
    <section ref={hero} className="relative flex min-h-[calc(104svh-4rem)] flex-col overflow-hidden md:min-h-[calc(104svh-4.5rem)]">
      <div className="pointer-events-none relative z-10 grid w-full items-center gap-4 pl-5 pr-4 pt-5 md:grid-cols-[minmax(0,1fr)_19rem] md:gap-8 md:pl-[max(2rem,calc((100vw-76rem)/2+2rem))] md:pr-[max(1.5rem,calc((100vw-76rem)/2-3.5rem))] md:pt-[min(7svh,4.5rem)] lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14 lg:pr-[max(1.5rem,calc((100vw-76rem)/2-4.5rem))]">
        <div className="pointer-events-auto max-w-2xl">
          <h1 className="text-[clamp(2.5rem,min(0.9rem+5.6vw,12.5svh),5.75rem)] md:whitespace-nowrap md:text-[clamp(3rem,min(6vw,11svh),5.25rem)] font-bold leading-[0.95] text-hutan">{nama}</h1>
          <p className="mt-3 text-base leading-snug md:mt-4 md:text-lg xl:text-xl xl:leading-normal md:[@media(max-height:720px)]:text-base">
            Satu desa dengan lima kampung di kaki Gunung Cakrabuana, {lokasi}. <span className="max-sm:hidden">
              Semboyannya <strong className="font-semibold text-daun-tua">{motto}</strong>
              {artiMotto && <>, {artiMotto.charAt(0).toLowerCase() + artiMotto.slice(1)}</>}.
            </span>
          </p>
          <h2 className="mt-3 text-xl md:mt-5 md:text-2xl xl:text-3xl md:[@media(max-height:720px)]:mt-3 md:[@media(max-height:720px)]:text-xl max-md:[@media(max-height:820px)]:hidden">Lima kampung di {nama}</h2>
        </div>

        {aktif && (
          <div
            {...tahan}
            aria-live={dipilihSendiri ? "polite" : "off"}
            className="pointer-events-auto w-full rounded-panel border border-garis bg-gading p-3.5 md:justify-self-end md:p-4"
          >
            <div className="grid">
              {/* Salinan tak terlihat menjaga tinggi kartu tetap sama saat kampung berganti. */}
              {kampung.map((k) => (
                <div key={k.id} aria-hidden className="invisible col-start-1 row-start-1 flex items-center gap-3">
                  <Identitas k={k} foto={foto[k.nama]} />
                </div>
              ))}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={aktif.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.16 }}
                  className="col-start-1 row-start-1 flex items-center gap-3"
                >
                  <Identitas k={aktif} foto={foto[aktif.nama]} />
                </motion.div>
              </AnimatePresence>
            </div>
            <p className="mt-2.5 border-t border-garis pt-2 text-sm font-medium text-daun-tua md:mt-3 md:pt-2.5 max-md:[@media(max-height:820px)]:hidden">Bagian dari {nama}</p>
            <dl className="mt-2 grid grid-cols-3 gap-3">
              {(
                [
                  ["Jiwa", aktif.laki + aktif.perempuan],
                  ["Keluarga", aktif.jumlah_kk],
                  ["Hektare", Math.round(luas)],
                ] as const
              ).map(([label, n]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="text-sm text-lumut">{label}</dt>
                  <dd className="font-judul text-xl font-semibold tabular-nums">
                    <Angka nilai={n} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>

      <div className="relative -mt-6 min-h-[13rem] flex-1 md:-mt-[15svh] md:min-h-[14rem]">
        <svg viewBox={`0 0 ${L} ${T}`} preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
          <defs>
            <clipPath id="alir">
              <motion.rect
                x="0"
                width={L}
                y="0"
                initial={{ height: 0 }}
                animate={{ height: T }}
                transition={{ duration: 2.2, delay: 0.35, ease: [0.45, 0, 0.3, 1] }}
              />
            </clipPath>
          </defs>
          <path d="M0 190C160 150 260 138 380 150C520 164 640 196 800 190V260H0Z" fill="#e6ecd7" />
          <path d="M520 220C650 190 760 150 850 112C910 86 950 60 1000 44C1030 36 1050 52 1076 62C1150 92 1270 140 1440 168V260H520Z" fill="#dbe5c8" />
          {kampung.map((k, i) => {
            const b = baris[i];
            return (
              <motion.g
                key={k.id}
                initial={{ y: 60 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => pilihSendiri(i)}
                className="cursor-pointer"
              >
                <motion.path
                  d={petak(b.dasar, b.fase, b.tinggi)}
                  initial={false}
                  animate={{ fill: pilih === i ? "#f0c02b" : b.warna }}
                  transition={{ duration: 0.35 }}
                />
                {[16, 33].map((g) => (
                  <path
                    key={g}
                    d={garis(b.dasar + g, b.fase + g / 60, b.tinggi * 0.9)}
                    fill="none"
                    stroke={b.gelap && pilih !== i ? "#f5f3e8" : "#143a22"}
                    strokeOpacity={0.16}
                    strokeWidth={1.5}
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
              </motion.g>
            );
          })}
          <path d={sungai} fill="#f5f3e8" clipPath="url(#alir)" className="pointer-events-none" />
        </svg>

        {kampung.map((k, i) => {
          const b = baris[i];
          return (
            <button
              key={k.id}
              type="button"
              aria-pressed={pilih === i}
              onClick={() => pilihSendiri(i)}
              {...tahan}
              style={
                {
                  // Nama terbawah tidak boleh terpotong saat gambarnya pendek.
                  top: `min(${((b.dasar + 22) / T) * 100}%, calc(100% - 2.75rem - 4svh))`,
                  "--kiri": b.kiri,
                  "--kiri-ponsel": b.kiriPonsel,
                } as React.CSSProperties
              }
              className={`absolute left-(--kiri-ponsel) rounded-lg px-1.5 py-0.5 font-judul text-base font-semibold underline-offset-4 hover:underline md:left-(--kiri) md:px-2.5 md:py-1 md:text-2xl ${
                pilih !== i && b.gelap ? "text-tulang" : "text-hutan"
              }`}
            >
              {k.nama}
            </button>
          );
        })}
      </div>
    </section>
  );
}
