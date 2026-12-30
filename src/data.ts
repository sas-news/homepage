import type { ImageMetadata } from "astro";

import dOp from "@/assets/img/works/d-op.webp";
import fes78 from "@/assets/img/works/fes78.webp";
import kitelab from "@/assets/img/works/kitelab.webp";
import sasWatch from "@/assets/img/works/sas-watch.webp";
import shinbun from "@/assets/img/works/shinbun.webp";
import webspatialCompat from "@/assets/img/works/webspatial-compat.webp";
import yuragoo from "@/assets/img/works/yuragoo.webp";
import wikipediaSoccer from "@/assets/img/works/wikipedia-soccer.webp";

/** 発行日。号を改めるときは手で直さず、bun run new-issue を使う */
export const issued = "2026-12-30";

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
        subhead: "WebSpatial Compat npmで公開",
        body: [
            "Webページを立体的に見せる仕組み「WebSpatial」向けのサイトを、専用の実行環境がないヘッドセットでも空間に表示するライブラリ。ブラウザーがWebXRに対応していれば動く。",
            "対応していない機器では、WebSpatialのサイトはふつうの平らなページになる。このライブラリを入れるとボタンが一つ増え、押すとサイトが自分の周りに広がる。開発者が指定した要素は奥行きを持つ板になり、3Dモデルは立体で現れ、リンクは新しいウィンドウを開く。ウィンドウは動かしたり、大きさを変えたりでき、文字は内蔵のキーボードで打つ。",
            "入力は元のページにそのまま届くので、フォームなどの作り直しはいらない。",
            "まだ実験段階で、実機で確かめたのはQuest 2の1台だけ。ほかの多くはエミュレーターで確認した。",
        ],
        links: [
            { label: "デモ", url: "https://sas-news.github.io/webspatial-compat/" },
            { label: "GitHub", url: "https://github.com/sas-news/webspatial-compat" },
        ],
        image: webspatialCompat,
        alt: "空間に浮かぶWebページと、その手前に立つアメジストの3Dモデル",
        caption: "ページの手前に立つアメジスト。エミュレーターの画面",
    },
    {
        area: "shinbun",
        name: "Shinbun",
        headline: "原稿渡せば紙面に",
        subhead: "紙面を自動で組む「Shinbun」",
        body: [
            "記事を渡すと、新聞の紙面に組んでPDFにするツール。記事の配置、見出しの大きさ、罫線、余白を埋める広告まで自動で決まる。用意するのは見出しと本文だけ。",
            "1面やスポーツ面など13種類の型がある。コマンドのほか、AIからも操作できる。写真は白黒とカラーを選べ、A4に分けて印刷し、貼り合わせることもできる。導入の前に試せるデモもある。",
        ],
        links: [
            { label: "デモ", url: "https://sas-news.github.io/shinbun/" },
            { label: "GitHub", url: "https://github.com/sas-news/shinbun" },
        ],
        image: shinbun,
        alt: "Shinbunで組んだ架空の新聞の1面",
        caption: "Shinbunで組んだ架空の新聞",
    },
    {
        area: "watch",
        name: "SAS-Watch",
        headline: "腕時計も自分で作る",
        subhead: "ESP32で動く「SAS-Watch」",
        body: [
            "市販の小さな基板で動くスマートウォッチ。時計、タイマー、メモ、通知、音楽の操作などを備え、見た目はテーマで着せ替えられる。歩く大会のための専用モードもあり、アプリは後から足せる作りにした。",
            "中のプログラムはC++で書いた。パソコンで画面を確かめるシミュレーターと、スマホとつながる連携アプリも作り、時計をふだんから動かしながら開発を続けている。",
        ],
        links: [{ label: "GitHub", url: "https://github.com/sas-news/SAS-Watch" }],
        image: sasWatch,
        alt: "SAS-Watchの時計画面2種類",
        caption: "文字盤2種の画面",
    },
    {
        area: "kite",
        name: "KiteLab",
        headline: "風読み凧揚げ",
        subhead: "VR対応の「KiteLab」",
        body: [
            "風を読んで凧を揚げつづけるゲーム。ブラウザーで動くメタバース「XRift」向けで、PCでもVRでも遊べる。",
            "糸を巻き、出し、切れそうなら逃がす。凧の形や大きさ、しっぽも決められる。仕組みの図解も付けた。",
        ],
        links: [{ label: "GitHub", url: "https://github.com/sas-news/kitelab" }],
        image: kitelab,
        alt: "夕焼けの平野の上を飛ぶ凧",
        caption: "夕焼けの空に揚がる凧",
    },
    {
        area: "fes",
        name: "第78回栄光祭 公式サイト",
        headline: "栄光祭サイト",
        body: [
            "25年5月に開かれた第78回栄光祭の公式サイト。コーディングを担当した。AstroとReactで作り、地図も組み込んだ。",
        ],
        links: [{ label: "サイト", url: "https://fes78.eikogakuen.com" }],
        image: fes78,
        alt: "第78回栄光祭公式サイトのトップページ",
        caption: "サイトのトップページ",
    },
    {
        area: "pong",
        name: "Discord Pong",
        headline: "通話中に対戦",
        subhead: "「Discord Pong」",
        body: [
            "球を打ち合う対戦ゲーム。Discordの中で遊べる。24年に作った。二人の画面で球がずれないよう、互いに位置を送り合う。",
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
        subhead: "鑑賞アプリ「atArt」",
        body: [
            "絵画鑑賞をもっと楽しくするアプリ。絵の好きな位置を選んで、コメントを付けられる。23年に作った。",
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
        alt: "ゆらぐー！ ひとことで、この子を引っぱり合うゲーム。",
        url: "https://yuragoo.sasnews.dev",
        repo: "https://github.com/sas-news/yuragoo",
    },
    {
        name: "Wikipedia Soccer",
        kind: "2人対戦ゲーム",
        image: wikipediaSoccer,
        alt: "サッカー場に見立てた図。寿司から始まり、江戸時代、米、ピザ、東京都、夏と記事をたどってゴールの花火へ向かう。リンクをたどって、逆転！",
        url: "https://wiki-soccer.sasnews.dev",
        repo: "https://github.com/sas-news/Wikipedia-Soccer",
    },
];

/** 題字の下に入れる2行 */
export const taglines = ["Webに沈む高校3年生の", "作品を載せる個人サイト"];

/** 囲みの見出し */
export const boxes = {
    accounts: "連絡先",
    articles: "書いた記事",
    skills: "使う技術",
    all: "全作品と全記事",
};

export const accounts = [
    { name: "GitHub", id: "sas-news", url: "https://github.com/sas-news" },
    { name: "X", id: "sas_shinbun", url: "https://x.com/sas_shinbun" },
    { name: "Zenn", id: "sasnews", url: "https://zenn.dev/sasnews" },
    { name: "Qiita", id: "SASNEWS", url: "https://qiita.com/SASNEWS" },
];

export const email = "contact@sasnews.dev";

/** 1面に載せる記事。全記事は articles.json にある */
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
];

export const skills = [
    { label: "言語", items: "TypeScript、Python、Java、C++" },
    { label: "Web", items: "Astro、React、Next.js、Three.js" },
    { label: "電子", items: "EV3、ESP32、Arduino" },
    { label: "制作", items: "After Effects、Blender、Figma" },
];
