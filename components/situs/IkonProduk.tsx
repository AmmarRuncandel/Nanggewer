import type { IconType } from "react-icons";
import { GiBee, GiGoat, GiHoneyJar, GiPalmTree } from "react-icons/gi";
import { PiBird, PiCoffeeBean, PiCookie, PiEgg, PiFish, PiGrains, PiLeaf, PiPepper, PiPlant } from "react-icons/pi";

const aturan: [RegExp, IconType][] = [
  [/gula aren|^aren/i, GiPalmTree],
  [/teuweul/i, GiBee],
  [/madu/i, GiHoneyJar],
  [/padi|beras/i, PiGrains],
  [/kopi/i, PiCoffeeBean],
  [/rempah/i, PiPepper],
  [/domba|kambing/i, GiGoat],
  [/ikan/i, PiFish],
  [/puyuh/i, PiEgg],
  [/ayam|burung/i, PiBird],
  [/durian/i, PiPlant],
  [/kerupuk|dodol|wajik|comring|citruk/i, PiCookie],
];

export function IkonProduk({ nama, className }: { nama: string; className?: string }) {
  const Ikon = aturan.find(([pola]) => pola.test(nama))?.[1] ?? PiLeaf;
  return <Ikon aria-hidden className={className} />;
}
