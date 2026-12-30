import type { ImageMetadata } from "astro";

import dOp from "@/assets/img/works/d-op.webp";
import fes78 from "@/assets/img/works/fes78.webp";
import kitelab from "@/assets/img/works/kitelab.webp";
import sasWatch from "@/assets/img/works/sas-watch.webp";
import shinbun from "@/assets/img/works/shinbun.webp";
import webspatialCompat from "@/assets/img/works/webspatial-compat.webp";
import yuragoo from "@/assets/img/works/yuragoo.webp";

export interface Link {
    label: string;
    url: string;
}

/** 記事。areaは紙面での位置(index.astroのgrid-template-areas) */
export interface Story {
    area: "lead" | "kite" | "shinbun" | "watch" | "fes" | "pong" | "art";
    name: string;
    headline: string;
    subhead?: string;
    /** 1要素が1段落 */
    body: string[];
    links: Link[];
    image?: ImageMetadata;
    alt?: string;
    caption?: string;
}

export const stories: Story[] = [
    {
        area: "lead",
        name: "WebSpatial Compat",
        headline: "平らなサイトが空間に",
        subhead: "専用ランタイム不要 npmで公開",
        body: [
            "WebSpatial用に作られたサイトを、専用ランタイムのないヘッドセットでも空間に表示するライブラリ「WebSpatial Compat」をnpmで公開した。WebXRに対応したブラウザーがあれば動く。",
            "WebSpatialのサイトは、対応していないブラウザーではふつうの平らなページになる。このライブラリを入れるとボタンが一つ増え、押すとサイトが自分の周りに広がる。印を付けた要素は奥行きを持つ板になり、3Dモデルは立体で現れ、リンクは新しいウィンドウを開く。ウィンドウは動かしたり、大きさを変えたりでき、文字は内蔵のキーボードで打つ。",
            "入力は元のページにそのまま届くため、Reactの状態やフォームは書き換えなくてよい。",
            "まだ実験段階で、実機での確認はQuest 2の1台だけ。ほかの多くはエミュレーターで確かめている。",
        ],
        links: [
            { label: "デモ", url: "https://sas-news.github.io/webspatial-compat/" },
            { label: "GitHub", url: "https://github.com/sas-news/webspatial-compat" },
        ],
        image: webspatialCompat,
        alt: "空間に浮かぶWebページと、その手前に立つアメジストの3Dモデル",
        caption: "ページの手前に立つアメジスト。エミュレーターで撮影",
    },
    {
        area: "shinbun",
        name: "Shinbun",
        headline: "原稿渡せば紙面に",
        subhead: "見出しも罫線も自動で",
        body: [
            "記事を渡すと、日本の新聞の紙面に組んでPDFにするツール「Shinbun」を作った。記事の配置、見出しの大きさ、罫線、余白を埋める広告まで自動で決まる。用意するのは見出しと本文だけ。",
            "1面やスポーツ面など13種類の型がある。コマンドのほか、MCPサーバーとしてAIからも操作できる。写真は白黒とカラーを選べ、A4に分けて印刷して貼り合わせることもできる。",
        ],
        links: [
            { label: "デモ", url: "https://sas-news.github.io/shinbun/" },
            { label: "GitHub", url: "https://github.com/sas-news/shinbun" },
        ],
        image: shinbun,
        alt: "Shinbunで組んだ架空の新聞の1面",
    },
    {
        area: "watch",
        name: "SAS-Watch",
        headline: "腕時計も自分で作る",
        subhead: "ESP32で動くスマートウォッチ",
        body: [
            "ESP32-S3を積んだ基板で動くスマートウォッチ「SAS-Watch」を開発している。時計、タイマー、メモ、通知、音楽の操作などを備え、見た目はテーマで着せ替えられる。歩く大会のための専用モードもあり、アプリは後から足せる作りにした。",
            "ファームウェアはC++で書き、画面はLVGLで描く。パソコンで画面を確かめるシミュレーターと、Androidの連携アプリも作った。実機をふだんから動かしながら開発を続けている。",
        ],
        links: [{ label: "GitHub", url: "https://github.com/sas-news/SAS-Watch" }],
        image: sasWatch,
        alt: "SAS-Watchの時計画面2種類",
    },
    {
        area: "kite",
        name: "KiteLab",
        headline: "風読み凧揚げ",
        body: [
            "風を読んで凧を揚げつづける、XRift用のワールド「KiteLab」を作った。PC、スマホ、VRのどれでも遊べる。",
            "糸を巻き、出し、切れそうなら逃がす。VRなら両手でたぐることもできる。凧の形や大きさ、しっぽは自分で決められる。凧がなぜ揚がるのかを図で説明した資料も付けた。",
        ],
        links: [{ label: "GitHub", url: "https://github.com/sas-news/kitelab" }],
        image: kitelab,
        alt: "夕焼けの平野の上を飛ぶ凧",
    },
    {
        area: "fes",
        name: "第78回栄光祭 公式サイト",
        headline: "栄光祭サイト",
        body: [
            "2025年5月に開かれた第78回栄光祭の公式サイトで、コーディングを担当した。AstroとReactで作り、地図にはLeafletを使った。",
        ],
        links: [{ label: "サイト", url: "https://fes78.eikogakuen.com" }],
        image: fes78,
        alt: "第78回栄光祭公式サイトのトップページ",
    },
    {
        area: "pong",
        name: "Discord Pong",
        headline: "通話中にPong",
        body: [
            "Discordの中で遊べる「Discord Pong」を2024年に作った。Three.jsで描いている。作り方は記事にまとめた。",
        ],
        links: [
            { label: "記事", url: "https://zenn.dev/sasnews/articles/3df0c2608b3230" },
            { label: "GitHub", url: "https://github.com/sas-news/Discord-Pong" },
        ],
    },
    {
        area: "art",
        name: "atArt",
        headline: "絵にコメント",
        body: [
            "絵の好きな位置にコメントを付けられる鑑賞アプリ「atArt」を2023年に作った。Next.jsとFirebaseを使った。",
        ],
        links: [{ label: "GitHub", url: "https://github.com/EK-FLL/shin_at-art" }],
    },
];

/** 紙面の下の広告欄 */
export const ads = [
    {
        name: "d-OP",
        kind: "Chrome・Firefox拡張機能",
        image: dOp,
        alt: "OPスキップするわけないだろっ d-OP OPだけ見てやろうってんだ",
        url: "https://d-op.sasnews.dev",
        repo: "https://github.com/sas-news/d-op",
    },
    {
        name: "ゆらぐー！",
        kind: "2〜6人用パーティーゲーム",
        image: yuragoo,
        alt: "ゆらぐー！ なまえのない生命体を、みんなのひとことで引っ張るパーティーゲーム。",
        url: "https://yuragoo.sasnews.dev",
        repo: "https://github.com/sas-news/yuragoo",
    },
    {
        name: "Wikipedia Soccer",
        kind: "2人対戦ゲーム",
        copy: ["リンクをたどって", "先にゴールへ。"],
        note: "二人で同じページを引っぱり合うWikipediaゲーム",
        url: "https://wiki-soccer.sasnews.dev",
        repo: "https://github.com/sas-news/Wikipedia-Soccer",
    },
];

export const accounts = [
    { name: "GitHub", id: "sas-news", url: "https://github.com/sas-news" },
    { name: "X", id: "sas_shinbun", url: "https://x.com/sas_shinbun" },
    { name: "Zenn", id: "sasnews", url: "https://zenn.dev/sasnews" },
    { name: "Qiita", id: "SASNEWS", url: "https://qiita.com/SASNEWS" },
];

export const email = "contact@sasnews.dev";

/** 新しい順 */
export const articles = [
    {
        title: "ConoHa APIでVPSを生やしては消したい",
        url: "https://qiita.com/SASNEWS/items/3bed0d119a55963a4df5",
    },
    {
        title: "Pybricksでシリアル通信してみる",
        url: "https://qiita.com/SASNEWS/items/9c2f3e521a0ba01d1aad",
    },
    {
        title: "PongゲームのDiscord アクティビティを自作する",
        url: "https://zenn.dev/sasnews/articles/3df0c2608b3230",
    },
    {
        title: "全力で爆速にするAstro",
        url: "https://zenn.dev/sasnews/articles/5a0f8d40b889d5",
    },
    {
        title: "EV3のOSと言語を完全に理解する",
        url: "https://zenn.dev/sasnews/articles/c98fd688200a6d",
    },
];

export const skills = [
    { label: "言語", items: "TypeScript、Python、Java、C++" },
    { label: "Web", items: "Astro、React、Next.js、Three.js" },
    { label: "電子", items: "EV3、ESP32、Arduino" },
    { label: "制作", items: "After Effects、Blender、Figma" },
];
