// [immagine, pagina prodotto, nome]
export const covers: [string, string, string][] = `E537D68B-C9A1-4052-9437-5B216F349E58.jpg?v=1776302178|cover-shiva-vangelo|Shiva Vangelo
IMG-2504.png?v=1786484252|cover-personalizzata|Con la tua foto
4D1A5542-CD39-4E3F-88EE-053E828EE6D0.jpg?v=1744938962|cover-shiva-milano-angels|Shiva Duomo Milano Angels
1A3D19AC-C5C0-448D-8B7A-1D5918B948B4.jpg?v=1745639774|cover-shiva-milano-angels-1|Shiva Milano Angels
04a216a9-a51a-4bc2-b018-76547a5154a4.png?v=1784380166|cover-vangelo-croce-shiva|Vangelo croce
IMG-5125.jpg?v=1769029437|cover-shiva-anche-se-non-lo-sai|Anche se non lo sai
IMG-1470.png?v=1784324559|cover-shiva-smoke-theet|Smoke Theet
IMG-5131.jpg?v=1769030100|cover-shiva-e-sfera|Shiva e Sfera
2F3D5BEF-5EAA-4940-9868-8BC288508E7B.png?v=1750851185|cover-kid-yugi|Kid Yugi
IMG-4847.jpg?v=1790429240|senza-titolo-26set_15-25-27|Sfera Purosangue
FC86B591-13FF-4035-AE9A-C678AA096A14.png?v=1758194552|cover-sfera-ebbasta-dream|Sfera Dream
FFDADFC7-202F-4B16-9F62-C6B94D38BA24.png?v=1746304058|cover-baby-tony-effe|Baby Tony Effe
E8F806C9-208F-46E7-8FB5-9B7CBB61AC10.png?v=1745639713|cover-santana-money-ganga|Santana Money Gang
D37ECE4D-3067-4469-920C-4B46EFCCC226.png?v=1745639712|cover-lazza-pray|Lazza Pray
0CC54134-DEF8-4E13-9676-FFBA22047A3C.png?v=1745639774|cover-shiva-ghetto|Shiva Ghetto
file_0000000091c481f5bc55847c1ec4f74c.png?v=1788863519|cover-anna-pepe-orange|Anna Pepe orange
IMG-20260908-WA0045.jpg?v=1788864317|cover-anna-pepe-purple|Anna Pepe purple`.split("\n").map(l => l.split("|") as [string, string, string]);
export const img = (f: string, w = 300) => `https://subzerolab.store/cdn/shop/files/${f}&width=${w}`;
