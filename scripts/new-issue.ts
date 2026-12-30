// 次の号を始める: bun run new-issue 2027-01-15
// 今の1面を public/issues/<発行日>/ に丸ごと残してから、発行日を新しくする
import { existsSync } from "node:fs";
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { execSync } from "node:child_process";
import { issued } from "../src/data";

const next = process.argv[2] ?? "";
if (!/^\d{4}-\d{2}-\d{2}$/.test(next) || Number.isNaN(Date.parse(next)))
    throw new Error("発行日を 2027-01-15 の形で指定してください");
if (next <= issued) throw new Error(`今の発行日(${issued})より後の日付にしてください`);
const dir = `public/issues/${issued}`;
if (existsSync(dir)) throw new Error(`${dir} はすでにあります`);

execSync("bun run build", { stdio: "inherit" });

// 後の変更に左右されないよう、使っている画像と書体も一緒に写す
const html = await readFile("dist/index.html", "utf8");
const assets = new Set(html.match(/\/_astro\/[\w.-]+/g));
await mkdir(`${dir}/_astro`, { recursive: true });
for (const asset of assets) await cp(`dist${asset}`, `${dir}${asset}`);
await writeFile(
    `${dir}/index.html`,
    html
        .replaceAll("/_astro/", `/issues/${issued}/_astro/`)
        .replace(/(<link rel="canonical" href="[^"]*?)\/?"/, `$1/issues/${issued}/"`)
);

const data = await readFile("src/data.ts", "utf8");
await writeFile("src/data.ts", data.replace(`issued = "${issued}"`, `issued = "${next}"`));
execSync("bun run articles", { stdio: "inherit" });
console.log(
    `${issued}号を ${dir} に残しました。src/data.ts を書き換えて ${next}号を作ってください`
);
