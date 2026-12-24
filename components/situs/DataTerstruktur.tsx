import type { ProfilDesa } from "@/lib/data/tipe";
import { GAMBAR_BAGIKAN, jsonLd, KATA_KUNCI, PETA_KANTOR, URL_SITUS, urlPenuh } from "@/lib/situs";

/**
 * Data terstruktur schema.org untuk mesin pencari: situs, organisasi pemerintah
 * desa, dan wilayah desa. Membantu Google mengenali situs ini sebagai entitas
 * "Desa Nanggewer, Tasikmalaya" (knowledge panel, peta, dan hasil lokal).
 */
export function DataTerstruktur({ profil }: { profil: ProfilDesa }) {
  const alamat = {
    "@type": "PostalAddress",
    streetAddress: profil.alamat.split(",").slice(0, 2).join(",").trim(),
    addressLocality: `Desa ${profil.nama.replace(/^Desa\s+/i, "")}`,
    addressRegion: profil.provinsi,
    postalCode: profil.kode_pos,
    addressCountry: "ID",
  };
  const geo =
    profil.latitude != null && profil.longitude != null
      ? { "@type": "GeoCoordinates", latitude: profil.latitude, longitude: profil.longitude }
      : undefined;
  const telepon = profil.telepon || (profil.whatsapp ? `+${profil.whatsapp}` : undefined);

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${URL_SITUS}/#situs`,
        url: urlPenuh("/"),
        name: `${profil.nama}, Tasikmalaya`,
        alternateName: ["Nanggewer", "Desa Nanggewer", "Nanggewer Tasikmalaya", "Desa Nanggewer Pagerageung"],
        inLanguage: "id-ID",
        image: urlPenuh(GAMBAR_BAGIKAN.url),
        publisher: { "@id": `${URL_SITUS}/#pemdes` },
      },
      {
        "@type": "GovernmentOrganization",
        "@id": `${URL_SITUS}/#pemdes`,
        name: `Pemerintah ${profil.nama}`,
        alternateName: [`Pemdes ${profil.nama.replace(/^Desa\s+/i, "")}`, `Kantor ${profil.nama}`],
        url: urlPenuh("/"),
        logo: urlPenuh("/desa/ikon-512.png"),
        image: urlPenuh(GAMBAR_BAGIKAN.url),
        email: profil.email || undefined,
        telephone: telepon,
        address: alamat,
        areaServed: { "@id": `${URL_SITUS}/#wilayah` },
        keywords: KATA_KUNCI.join(", "),
      },
      {
        "@type": ["AdministrativeArea", "Place"],
        "@id": `${URL_SITUS}/#wilayah`,
        name: profil.nama,
        description: `${profil.nama}, Kecamatan ${profil.kecamatan}, Kabupaten ${profil.kabupaten}, ${profil.provinsi}.`,
        address: alamat,
        geo,
        hasMap: PETA_KANTOR,
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: `Kecamatan ${profil.kecamatan}`,
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: `Kabupaten ${profil.kabupaten}`,
            containedInPlace: { "@type": "AdministrativeArea", name: profil.provinsi },
          },
        },
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />;
}
