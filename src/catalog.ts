import saved from "./articles.json";

export interface CatalogWork {
    name: string;
    description: string;
    year: number;
    url?: string;
    repo?: string;
}

/**
 * 作品の目録。1面から外した作品もここに残し、行を消さない。
 * 1面に載せる作品は、先にここへ加える(ないとビルドが止まる)。
 */
export const works: CatalogWork[] = [
    {
        name: "WebSpatial Compat",
        description:
            "WebSpatial向けのサイトを、専用の実行環境がない機器でも空間に表示するライブラリ",
        year: 2026,
        url: "https://sas-news.github.io/webspatial-compat/",
        repo: "https://github.com/sas-news/webspatial-compat",
    },
    {
        name: "Shinbun",
        description: "記事を渡すと、新聞の紙面に組んでPDFにするツール",
        year: 2026,
        url: "https://sas-news.github.io/shinbun/",
        repo: "https://github.com/sas-news/shinbun",
    },
    {
        name: "KiteLab",
        description: "風を読んで凧を揚げつづける、XRift向けのゲーム",
        year: 2026,
        repo: "https://github.com/sas-news/kitelab",
    },
    {
        name: "SAS-Watch",
        description: "ESP32-S3で動く自作スマートウォッチ",
        year: 2026,
        repo: "https://github.com/sas-news/SAS-Watch",
    },
    {
        name: "ゆらぐー！",
        description: "なまえのない生命体を、みんなのひとことで引っ張るパーティーゲーム",
        year: 2026,
        url: "https://yuragoo.sasnews.dev",
        repo: "https://github.com/sas-news/yuragoo",
    },
    {
        name: "d-OP",
        description: "dアニメストアのOPとEDだけを連続再生するブラウザー拡張機能",
        year: 2026,
        url: "https://d-op.sasnews.dev",
        repo: "https://github.com/sas-news/d-op",
    },
    {
        name: "Wikipedia Soccer",
        description: "リンクをたどって先に自分のゴール記事へ着いた人が勝つ、2人対戦ゲーム",
        year: 2026,
        url: "https://wiki-soccer.sasnews.dev",
        repo: "https://github.com/sas-news/Wikipedia-Soccer",
    },
    {
        name: "第78回栄光祭 公式サイト",
        description: "文化祭の公式サイト。コーディングを担当",
        year: 2025,
        url: "https://fes78.eikogakuen.com",
    },
    {
        name: "Discord Pong",
        description: "Discordの中で遊べる対戦ゲーム",
        year: 2024,
        repo: "https://github.com/sas-news/Discord-Pong",
    },
    {
        name: "atArt",
        description: "絵の好きな位置にコメントを付けられる鑑賞アプリ",
        year: 2023,
        repo: "https://github.com/EK-FLL/shin_at-art",
    },
];

/** 記事の目録。bun run articles がZennとQiitaから足していく */
export const allArticles = saved;
