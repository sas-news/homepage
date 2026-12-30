import type { ImageMetadata } from "astro";

import atArt from "@/assets/img/works/atart.webp";
import discordPong from "@/assets/img/works/discord-pong.webp";
import dOp from "@/assets/img/works/d-op.webp";
import fes78 from "@/assets/img/works/fes78.webp";
import kitelab from "@/assets/img/works/kitelab.webp";
import particlePlayground from "@/assets/img/works/particle-playground.webp";
import sasWatch from "@/assets/img/works/sas-watch.webp";
import shinbun from "@/assets/img/works/shinbun.webp";
import superSnsSimulator from "@/assets/img/works/super-sns-simulator.webp";
import webspatialCompat from "@/assets/img/works/webspatial-compat.webp";
import yuragoo from "@/assets/img/works/yuragoo.webp";

export interface Work {
    name: string;
    description: string;
    tech: string;
    year: number;
    /** 動くもの(サイト、デモ)のURL */
    url?: string;
    /** GitHubの「所有者/リポジトリ」 */
    repo?: string;
}

export interface PicturedWork extends Work {
    image: ImageMetadata;
    alt: string;
}

export const accounts = [
    { name: "GitHub", icon: "github", id: "sas-news", url: "https://github.com/sas-news" },
    { name: "X", icon: "x", id: "sas_shinbun", url: "https://x.com/sas_shinbun" },
    { name: "Zenn", icon: "zenn", id: "sasnews", url: "https://zenn.dev/sasnews" },
    { name: "Qiita", icon: "qiita", id: "SASNEWS", url: "https://qiita.com/SASNEWS" },
] as const;

/** 1面トップ。headlineは縦見出しになるので短く */
export const lead: PicturedWork & { headline: [string, string] } = {
    name: "WebSpatial Compat",
    headline: ["平らなページが", "空間に飛び出す"],
    description:
        "WebSpatial用に作られたサイトを、専用ランタイムのないヘッドセットでも空間に表示するライブラリ。ボタンを1つ押すと、ページの要素が奥行きを持ち、3Dモデルが目の前に出てきます。",
    tech: "TypeScript、React、Three.js、WebXR",
    year: 2026,
    url: "https://sas-news.github.io/webspatial-compat/",
    repo: "sas-news/webspatial-compat",
    image: webspatialCompat,
    alt: "空間に浮かぶWebページと、その手前に立つアメジストの3Dモデル",
};

export const works: PicturedWork[] = [
    {
        name: "Shinbun",
        description:
            "記事を渡すと、日本の新聞の紙面に自動で組んでPDFにするツール。コマンドとMCPから使えます。",
        tech: "Python",
        year: 2026,
        url: "https://sas-news.github.io/shinbun/",
        repo: "sas-news/shinbun",
        image: shinbun,
        alt: "Shinbunで組んだ1面、スポーツ面、社会面",
    },
    {
        name: "ゆらぐー！",
        description:
            "なまえのない生命体を、みんなのひとことで引っ張るパーティーゲーム。ブラウザでもDiscordでも遊べます。",
        tech: "React、Cloudflare Workers",
        year: 2026,
        url: "https://yuragoo.sasnews.dev",
        repo: "sas-news/yuragoo",
        image: yuragoo,
        alt: "ゆらぐー！のタイトルと、緑色の生命体",
    },
    {
        name: "d-OP",
        description:
            "dアニメストアのOPとEDだけを抜き出して連続再生する、ChromeとFirefoxの拡張機能。",
        tech: "WXT、Astro、Cloudflare Workers",
        year: 2026,
        url: "https://d-op.sasnews.dev",
        repo: "sas-news/d-op",
        image: dOp,
        alt: "d-OPのロゴと「OPスキップするわけないだろっ」の文字",
    },
    {
        name: "KiteLab",
        description: "風を読んで凧を揚げつづける、XRift用のワールド。PC、スマホ、VRに対応。",
        tech: "TypeScript",
        year: 2026,
        repo: "sas-news/kitelab",
        image: kitelab,
        alt: "夕焼けの平野の上を飛ぶ凧",
    },
    {
        name: "SAS-Watch",
        description:
            "ESP32-S3で動く自作スマートウォッチ。ファームウェアからAndroidの連携アプリまで作っています。",
        tech: "C++、LVGL、Kotlin",
        year: 2026,
        repo: "sas-news/SAS-Watch",
        image: sasWatch,
        alt: "SAS-Watchの時計画面2種類",
    },
    {
        name: "Particle Playground",
        description:
            "磁力で粒子の群れを引き寄せ、自分の陣地に集めるブラウザゲーム。2人でも遊べます。",
        tech: "JavaScript",
        year: 2026,
        url: "https://sas-news.github.io/particle-playground/",
        repo: "sas-news/particle-playground",
        image: particlePlayground,
        alt: "左右の陣地の間を粒子の群れが動くゲーム画面",
    },
];

/** 画像なしで載せる小さめのもの */
export const briefs: Work[] = [
    {
        name: "Wikipedia Soccer",
        description:
            "Wikipediaのリンクをたどり、先に自分のゴール記事へ着いた人が勝つ2人対戦ゲーム。",
        tech: "TypeScript",
        year: 2026,
        url: "https://wiki-soccer.sasnews.dev",
        repo: "sas-news/Wikipedia-Soccer",
    },
    {
        name: "EV3 × Muse Gadget",
        description:
            "LEGO EV3をMetaのMuse Gadgetにして、会話とモーター操作をできるようにするもの。",
        tech: "Python、C",
        year: 2026,
        repo: "sas-news/ev3-muse-gadget",
    },
    {
        name: "conoha-port-gate",
        description: "ConoHa VPSを必要なときだけ作り、終わったら削除するポート開放ツール。",
        tech: "Python",
        year: 2026,
        repo: "sas-news/conoha-port-gate",
    },
    {
        name: "チェックメイゴ",
        description: "チェスと囲碁を1枚の盤に重ねた、2人用の混合ゲーム。",
        tech: "JavaScript",
        year: 2026,
        url: "https://sas-news.github.io/checkmeigo/",
        repo: "sas-news/checkmeigo",
    },
];

export const pastWorks: PicturedWork[] = [
    {
        name: "第78回栄光祭 公式サイト",
        description: "文化祭の公式サイト。コーディングを担当しました。",
        tech: "Astro、React、Leaflet",
        year: 2025,
        url: "https://fes78.eikogakuen.com",
        image: fes78,
        alt: "第78回栄光祭公式サイトのトップページ",
    },
    {
        name: "Discord Pong",
        description: "Discordの通話中に遊べるPongゲーム。",
        tech: "React、Three.js、WebSocket",
        year: 2024,
        repo: "sas-news/Discord-Pong",
        image: discordPong,
        alt: "3DのPongのゲーム画面",
    },
    {
        name: "Super SNS Simulator",
        description: "言語の壁をなくすSNSのモックアップ。",
        tech: "React、TypeScript",
        year: 2024,
        image: superSnsSimulator,
        alt: "SNSのタイムライン画面",
    },
    {
        name: "atArt",
        description: "絵の好きな位置にコメントを付けられる鑑賞アプリ。",
        tech: "Next.js、Firebase",
        year: 2023,
        repo: "EK-FLL/shin_at-art",
        image: atArt,
        alt: "神奈川沖浪裏にコメントが付いた画面",
    },
];

export const articles = [
    {
        title: "ConoHa APIでVPSを生やしては消したい",
        url: "https://qiita.com/SASNEWS/items/3bed0d119a55963a4df5",
        site: "Qiita",
        date: "2026-12-06",
    },
    {
        title: "Pybricksでシリアル通信してみる",
        url: "https://qiita.com/SASNEWS/items/9c2f3e521a0ba01d1aad",
        site: "Qiita",
        date: "2025-09-03",
    },
    {
        title: "PongゲームのDiscord アクティビティを自作する",
        url: "https://zenn.dev/sasnews/articles/3df0c2608b3230",
        site: "Zenn",
        date: "2025-05-14",
    },
    {
        title: "全力で爆速にするAstro",
        url: "https://zenn.dev/sasnews/articles/5a0f8d40b889d5",
        site: "Zenn",
        date: "2024-06-19",
    },
    {
        title: "EV3のOSと言語を完全に理解する",
        url: "https://zenn.dev/sasnews/articles/c98fd688200a6d",
        site: "Zenn",
        date: "2023-10-28",
    },
];

export const skills = [
    { label: "言語", items: "TypeScript、JavaScript、HTML、CSS、Python、Java、C++" },
    { label: "Web", items: "Astro、React、Next.js、Vite、Three.js、Cloudflare Workers" },
    { label: "ハードウェア", items: "LEGO EV3 / SPIKE、ESP32、Arduino、Raspberry Pi" },
    { label: "環境", items: "Arch Linux、VS Code、Git、Bun" },
    {
        label: "映像・デザイン",
        items: "After Effects、Premiere Pro、Photoshop、Blender、Unity、Figma",
    },
];
