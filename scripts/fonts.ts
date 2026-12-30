// 書体ごとに、実際に使う文字だけを抜き出して src/assets/fonts に作る
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import subsetFont from "subset-font";
import { accounts, ads, boxes, skills, stories, taglines } from "../src/data";

const files = (await readdir("src", { recursive: true })).filter((f) => /\.(astro|ts)$/.test(f));
const source = (await Promise.all(files.map((f) => readFile(`src/${f}`, "utf8"))))
    .join("")
    // 画面に出ないコメントと代替テキストは除く
    .replace(/\/\*[\s\S]*?\*\/|\/\/ .*|<!--[\s\S]*?-->|alt: ".*"/g, "");
// 縦組みで使う全角数字と、日付の文字
const digits = "©0123456789０１２３４５６７８９年月日曜火水木金土令和";

const gothic = [
    stories.map((s) => [s.headline, s.caption, s.links.map((link) => link.label)]),
    ads.map((ad) => ad.name),
    skills.map((skill) => skill.label),
    accounts.map((account) => account.name),
    Object.values(boxes),
    taglines,
];
const bold = [stories.map((s) => s.subhead), ads.map((ad) => ad.copy)];

const fonts = [
    ["mincho", "noto-serif-jp", 500, source],
    ["mincho-bold", "noto-serif-jp", 900, bold.flat(9).join("")],
    ["gothic", "noto-sans-jp", 900, gothic.flat(9).join("")],
    ["title", "shippori-mincho-b1", 800, "SAS新聞"],
] as const;

await mkdir("src/assets/fonts", { recursive: true });
await Promise.all(
    fonts.flatMap(([name, pkg, weight, text]) =>
        ["japanese", "latin"].map(async (script) => {
            const file = `node_modules/@fontsource/${pkg}/files/${pkg}-${script}-${weight}-normal.woff2`;
            // 欧文側にある文字は和文側から省く
            const chars = [...new Set(text + (name === "title" ? "" : digits))].filter(
                (c) => script === "latin" || c > "\u00ff"
            );
            const font = await subsetFont(await readFile(file), chars.join(""), {
                targetFormat: "woff2",
            });
            await writeFile(`src/assets/fonts/${name}-${script}.woff2`, font);
        })
    )
);
