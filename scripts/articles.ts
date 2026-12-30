// ZennとQiitaの新しい記事を src/articles.json に足す。すでにある記事は、元のサイトから消えても残す
import { readFile, writeFile } from "node:fs/promises";

interface Article {
    title: string;
    url: string;
    site: string;
    date: string;
}
const FILE = "src/articles.json";

const get = async (url: string) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url}: ${response.status}`);
    return response.json();
};

const found: Article[] = [];
for (let page: number | null = 1; page;) {
    const zenn: any = await get(
        `https://zenn.dev/api/articles?username=sasnews&order=latest&page=${page}`
    );
    for (const a of zenn.articles)
        found.push({
            title: a.title,
            url: `https://zenn.dev${a.path}`,
            site: "Zenn",
            date: a.published_at.slice(0, 10),
        });
    page = zenn.next_page;
}
for (let page = 1; ; page++) {
    const items: any = await get(
        `https://qiita.com/api/v2/users/SASNEWS/items?per_page=100&page=${page}`
    );
    for (const a of items)
        found.push({ title: a.title, url: a.url, site: "Qiita", date: a.created_at.slice(0, 10) });
    if (items.length < 100) break;
}

const saved: Article[] = await readFile(FILE, "utf8").then(JSON.parse, () => []);
const byUrl = new Map([...saved, ...found].map((a) => [a.url, a]));
const all = [...byUrl.values()].sort((a, b) => b.date.localeCompare(a.date));
await writeFile(FILE, JSON.stringify(all, null, 4) + "\n");
console.log(`記事 ${saved.length}本 → ${all.length}本`);
