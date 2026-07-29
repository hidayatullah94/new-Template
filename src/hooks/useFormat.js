export function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export const formatRupiah = (num) => {
  return Intl.NumberFormat("idn-Id").format(num);
};

export let formatRomawi = [
  "0",
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
  "XII",
];
