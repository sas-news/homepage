// ページと書体ごとに、実際に使う文字だけを抜き出して src/assets/fonts に作る
import { mkdir, readFile, writeFile } from "node:fs/promises";
import subsetFont from "subset-font";
import { allArticles, works } from "../src/catalog";
import { accounts, ads, articles, boxes, email, skills, stories, taglines } from "../src/data";

// ページに直接書いた文字。画面に出ないコメントは除く
const template = async (page: string) =>
    (await readFile(`src/pages/${page}.astro`, "utf8")).replace(/\/\*[\s\S]*?\*\/|\/\/ .*/g, "");
const index = await template("index");
const archive = await template("archive");

// 縦組みで使う全角数字と、日付の文字
const digits = "©0123456789０１２３４５６７８９年月日曜火水木金土令和第号/";

const texts = {
    "front-mincho": [
        index,
        stories.map((s) => s.body),
        articles.map((a) => a.title),
        skills.map((s) => s.items),
        accounts.map((a) => a.id),
        ads.map((ad) => ad.kind),
        email,
    ],
    "front-mincho-bold": stories.map((s) => s.subhead),
    "front-gothic": [
        stories.map((s) => [s.headline, s.caption, s.links.map((link) => link.label)]),
        ads.map((ad) => ad.name),
        skills.map((skill) => skill.label),
        accounts.map((account) => account.name),
        Object.values(boxes),
        taglines,
    ],
    "front-title": "SAS新聞",
    "archive-mincho": [
        archive,
        works.map((w) => w.description),
        allArticles.map((a) => [a.title, a.site]),
    ],
    "archive-gothic": [archive, works.map((w) => w.name)],
};
const sources = {
    mincho: ["noto-serif-jp", 500],
    "mincho-bold": ["noto-serif-jp", 900],
    gothic: ["noto-sans-jp", 900],
    title: ["shippori-mincho-b1", 800],
} as const;

await mkdir("src/assets/fonts", { recursive: true });
await Promise.all(
    Object.entries(texts).flatMap(([name, text]) => {
        const style = name.replace(/^\w+?-/, "") as keyof typeof sources;
        const [pkg, weight] = sources[style];
        const used = [text].flat(9).join("") + (style === "title" ? "" : digits);
        return ["japanese", "latin"].map(async (script) => {
            const file = `node_modules/@fontsource/${pkg}/files/${pkg}-${script}-${weight}-normal.woff2`;
            // 欧文側にある文字は和文側から省く
            const chars = [...new Set(used)].filter((c) => script === "latin" || c > "\u00ff");
            const font = await subsetFont(await readFile(file), chars.join(""), {
                targetFormat: "woff2",
            });
            await writeFile(`src/assets/fonts/${name}-${script}.woff2`, font);
        });
    })
);
