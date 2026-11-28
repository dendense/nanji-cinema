"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { A, CAST, SNS, THEATERS_URL } from "../nanji/content";

const IMG = `${A}/images`;
const STILL = `${A}/ms`;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export const TRAILERS = [
  // 特報② leads: the others open on the same frame as the 序 key art.
  { id: "JFF9vzQhPW0", label: "特報②" },
  { id: "PoMq1TVEj-k", label: "予告②" },
  { id: "nIrUeZnHH-Y", label: "予告" },
  { id: "BuNAp1HGhaQ", label: "特報" },
];
const PLAYLIST = "https://youtube.com/playlist?list=PLmnMiSXtJEB3YIrhJTEEObmH7mf3qhg61";

export const SCENES = [
  // `en` is the top-bar menu label; `label` stays the scene's Japanese name.
  { id: "open", label: "序", en: "Prologue", night: false },
  { id: "story", label: "物語", en: "Story", night: false },
  { id: "trailer", label: "予告", en: "Trailer", night: true },
  { id: "cast", label: "登場人物", en: "Cast", night: false },
  { id: "music", label: "主題歌・原作", en: "Music & Novel", night: false },
  { id: "theaters", label: "劇場へ", en: "Theaters", night: false },
] as const;

export type SceneCtx = {
  trailer: string;
  setTrailer: (id: string) => void;
  playing: boolean;
  setPlaying: (p: boolean) => void;
};

/* ------------------------------------------------------------------ parts */

const rise = (d: number) => ({ "--d": d }) as CSSProperties;

/** A photograph at its native aspect ratio: width/height in, height:auto out. */
function Photo({
  src,
  w,
  h,
  alt,
  caption,
  d,
  sizes,
  priority,
  inRow,
  wide,
}: {
  src: string;
  w: number;
  h: number;
  alt: string;
  caption?: string;
  d: number;
  sizes: string;
  priority?: boolean;
  inRow?: boolean;
  /** spans the full width when rows collapse to two-up on phones */
  wide?: boolean;
}) {
  return (
    <figure
      className="nj-photo nj-rise"
      style={{ ...rise(d), ...(inRow ? ({ "--ar": (w / h).toFixed(3) } as CSSProperties) : {}) }}
      data-wide={wide ?? w / h > 2.5}
    >
      <Image src={src} width={w} height={h} alt={alt} sizes={sizes} priority={priority} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/* ------------------------------------------------------------------ 序 */

function Open() {
  return (
    <div className="nj-open">
      <div className="nj-open-art">
        <Photo
          src={`${IMG}/top3/main3_pc.jpg`}
          w={2400}
          h={1360}
          alt="寄り添って横たわり、見つめ合う櫂と暁海"
          d={0}
          sizes="(min-width: 860px) 66vw, 100vw"
          priority
        />
        <p className="nj-lead nj-rise" style={{ ...rise(3), textAlign: "center" }}>
          愛し合いながらも運命に翻弄され続けた<span className="nj-tcy">15</span>年──
          <span className="nj-nowrap">これは、愛と選択の物語</span>
        </p>
      </div>
      <div className="nj-open-side">
        <h1 className="nj-title-v nj-rise" style={rise(1)}>
          汝、星のごとく
        </h1>
        <p className="nj-catch-v nj-rise" style={rise(2)}>
          愛する人のために、
          <br />
          人生を誤りたい。
        </p>
        <div
          className="nj-rise"
          style={{ ...rise(4), writingMode: "vertical-rl", display: "flex", gap: 10, alignSelf: "flex-end" }}
        >
          <span className="nj-label" style={{ color: "var(--nj-evening)", fontWeight: 700 }}>
            大ヒット上映中
          </span>
          <span className="nj-label">第31回 釜山国際映画祭 正式出品</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ 物語 */

function Story() {
  return (
    <div className="nj-story">
      <div className="nj-story-text">
        <h2 className="nj-h nj-rise" style={rise(0)}>
          瀬戸内と東京。
          <br />
          <span className="nj-tcy">15</span>年の愛と選択。
        </h2>
        <div className="nj-lead nj-rise" style={rise(1)}>
          <p>
            美しい海と空が広がる、瀬戸内のとある島。島に転校してきた男子高校生・
            <ruby>
              櫂<rt>かい</rt>
            </ruby>
            <span className="nj-nowrap">（横浜流星）</span>と、この島で育った
            <ruby>
              暁海<rt>あきみ</rt>
            </ruby>
            <span className="nj-nowrap">（広瀬すず）。</span>
            ともに家庭に恵まれず、孤独を抱える2人は、互いに唯一の心の支えとなり、恋に落ちる。
          </p>
          <p>
            夢を掴むために上京する櫂と、家族のために島で働く暁海。そんな2人に、無情にも突き付けられるいくつもの“岐路”。
            <strong style={{ fontWeight: 700, color: "var(--nj-evening)" }}>
              15年の大恋愛の末に、2人のくだした決断とは。
            </strong>
          </p>
        </div>
      </div>
      <div className="nj-rows">
        <div className="nj-row">
          <Photo inRow src={`${IMG}/cast/cast_imgbg_pc.jpg`} w={2000} h={1359} wide alt="夕暮れの瀬戸内海に浮かぶ島々" caption="瀬戸内の島" d={2} sizes="(min-width: 860px) 32vw, 50vw" />
          <Photo inRow src={`${STILL}/bus.jpg`} w={1266} h={394} alt="バスの中で笑い合う高校生の暁海と櫂" caption="十七歳" d={3} sizes="(min-width: 860px) 66vw, 100vw" />
        </div>
        <div className="nj-row">
          <Photo inRow src={`${STILL}/desk.jpg`} w={652} h={394} alt="漫画の原稿に向かう櫂と尚人" caption="東京" d={4} sizes="(min-width: 860px) 20vw, 50vw" />
          <Photo inRow src={`${STILL}/flowers.jpg`} w={634} h={394} alt="島で母に寄り添う暁海" caption="島" d={5} sizes="(min-width: 860px) 20vw, 50vw" />
          <Photo inRow src={`${STILL}/fireworks.jpg`} w={650} h={394} wide alt="島の夜空に上がる花火" caption="岐路" d={6} sizes="(min-width: 860px) 20vw, 50vw" />
          <Photo inRow src={`${STILL}/hands.jpg`} w={1269} h={394} alt="指輪をはめた手が重なる" caption="選択" d={7} sizes="(min-width: 860px) 40vw, 100vw" />
        </div>
      </div>
      <p className="nj-h nj-rise" style={{ ...rise(8), textAlign: "center", fontSize: "clamp(18px, 1.9vw, 26px)" }}>
        迷うたびに、
        <ruby>
          星<rt>あなた</rt>
        </ruby>
        を求めた
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ 予告 */

function Trailer({ ctx }: { ctx: SceneCtx }) {
  const current = TRAILERS.find((t) => t.id === ctx.trailer) ?? TRAILERS[0];
  return (
    <div className="nj-trailer">
      <p className="nj-label nj-rise" style={{ ...rise(0), textAlign: "center" }}>
        累計200万部突破の本屋大賞受賞作を、藤井道人監督と横浜流星＆広瀬すずで映画化
      </p>
      <div className="nj-player nj-rise" style={rise(1)}>
        {ctx.playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${current.id}?autoplay=1&rel=0`}
            title={`映画『汝、星のごとく』${current.label}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- remote YouTube poster frame */}
            <img src={`https://i.ytimg.com/vi/${current.id}/maxresdefault.jpg`} alt="" />
            <div className="nj-player-play">
              <Button
                size="lg"
                className="h-14 rounded-none bg-white px-8 text-[15px] tracking-[0.14em] text-[color:var(--nj-night)] shadow-raised hover:bg-[var(--nj-sky)] [font-family:var(--font-nj-mincho)]"
                onClick={() => ctx.setPlaying(true)}
              >
                <Play className="size-4 fill-current" aria-hidden />
                {current.label}を再生
              </Button>
            </div>
          </>
        )}
      </div>
      <Tabs
        value={current.id}
        onValueChange={(v) => {
          ctx.setTrailer(v);
          ctx.setPlaying(false);
        }}
        className="nj-tabs nj-rise gap-0"
        style={rise(2)}
      >
        <TabsList variant="line" aria-label="予告編を選ぶ">
          {TRAILERS.map((t) => (
            <TabsTrigger key={t.id} value={t.id}>
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <a href={PLAYLIST} {...ext} className="nj-label nj-rise" style={{ ...rise(3), display: "inline-flex", alignItems: "center", gap: 4 }}>
        TVCM・特別映像をすべて見る
        <ArrowUpRight className="size-3.5" aria-hidden />
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------ 登場人物 */

function Person({ index, d, lead }: { index: number; d: number; lead?: boolean }) {
  const c = CAST[index];
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <figure
          tabIndex={0}
          className={`nj-person nj-rise ${lead ? "nj-person--lead" : ""}`}
          style={rise(d)}
          aria-label={`${c.roleRuby.text}${c.roleSuffix ?? ""}（${c.name}）`}
        >
          <Image
            src={`${IMG}/cast/castimg_l_${String(index + 1).padStart(2, "0")}.jpg`}
            width={1020}
            height={740}
            alt=""
            sizes={lead ? "(min-width: 860px) 24vw, 50vw" : "(min-width: 860px) 12vw, 33vw"}
          />
          <figcaption style={{ display: "grid", gap: 1 }}>
            <span className="nj-person-role">
              <ruby>
                {c.roleRuby.text}
                <rt>{c.roleRuby.ruby}</rt>
              </ruby>
              {c.roleSuffix}
            </span>
            <span className="nj-person-actor">{c.name}</span>
          </figcaption>
        </figure>
      </TooltipTrigger>
      <TooltipContent
        side="top"
        className="max-w-72 rounded-none bg-[var(--nj-night)] px-3 py-2 text-[13px] leading-relaxed tracking-wide text-white [font-family:var(--font-nj-mincho)]"
      >
        {c.memo}
      </TooltipContent>
    </Tooltip>
  );
}

function Cast() {
  return (
    <div className="nj-cast">
      <h2 className="nj-h nj-rise" style={{ ...rise(0), writingMode: "vertical-rl", alignSelf: "center" }}>
        登場人物
      </h2>
      <div className="nj-cast-grid">
        <div className="nj-cast-leads">
          <Person index={0} d={1} lead />
          <Person index={1} d={2} lead />
        </div>
        <div className="nj-cast-rest">
          {[2, 3, 4, 5, 6, 7, 8].map((i, k) => (
            <Person key={i} index={i} d={3 + k} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ 主題歌・原作 */

function Music() {
  return (
    <div className="nj-music">
      <Photo
        src={`${IMG}/song/song_img.jpg`}
        w={1000}
        h={625}
        alt="RADWIMPS"
        d={0}
        sizes="(min-width: 860px) 50vw, 100vw"
      />
      <div style={{ display: "grid", gap: "clamp(16px, 2.6vh, 28px)" }}>
        <div className="nj-rise" style={{ ...rise(1), display: "grid", gap: 6 }}>
          <p className="nj-h" style={{ fontSize: "clamp(22px, 2.3vw, 32px)" }}>
            主題歌「夕星 −ゆうづつ−」
          </p>
          <p className="nj-lead" style={{ lineHeight: 1.6 }}>
            RADWIMPS <span className="nj-label">（Muzinto Records / EMI）</span>
          </p>
        </div>
        <div className="nj-rule" />
        <div className="nj-book nj-rise" style={rise(2)}>
          <figure className="nj-photo">
            <Image
              src={`${IMG}/top/original_img.jpg`}
              width={424}
              height={596}
              alt="原作小説『汝、星のごとく』講談社文庫の表紙"
              sizes="(min-width: 860px) 12vw, 36vw"
            />
          </figure>
          <div style={{ display: "grid", gap: 8, alignContent: "end" }}>
            <p className="nj-lead" style={{ fontWeight: 700, fontSize: "clamp(16px, 1.4vw, 20px)", lineHeight: 1.6 }}>
              原作　凪良ゆう<span className="nj-nowrap">『汝、星のごとく』</span>
            </p>
            <p className="nj-label nj-links">
              <span>講談社文庫</span>
              <span>第20回本屋大賞受賞</span>
              <span>シリーズ累計200万部超</span>
            </p>
            <Button asChild variant="outline" size="sm" className="mt-1 w-fit rounded-none border-[color:var(--nj-evening)] bg-transparent text-[color:var(--nj-evening)] tracking-[0.1em] shadow-none hover:bg-[var(--nj-sky)]">
              <a href="https://www.kodansha.co.jp/book/products/0000413490" {...ext}>
                原作情報
                <ArrowUpRight aria-hidden />
              </a>
            </Button>
          </div>
        </div>
        <div className="nj-rule" />
        <div className="nj-rise" style={{ ...rise(3), display: "grid", gap: 12 }}>
          <dl className="nj-credits">
            <dt>監督</dt>
            <dd>藤井道人</dd>
            <dt>脚本</dt>
            <dd>安達奈緒子</dd>
            <dt>音楽</dt>
            <dd>大間々昂</dd>
          </dl>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <Badge variant="outline" className="rounded-none border-[color:var(--nj-hoodie)] bg-transparent tracking-[0.06em] text-[color:var(--nj-evening)]">
              第31回 釜山国際映画祭 アジア映画の窓部門 正式出品
            </Badge>
            <Badge className="rounded-none bg-[var(--nj-night)] tracking-[0.1em] text-white">PG12</Badge>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ 劇場へ */

function Theaters() {
  const share = [
    { label: "X", href: "https://x.com/intent/post?url=https://nanji.toho-movie.jp/&text=映画『汝、星のごとく』大ヒット上映中！&hashtags=汝星のごとく,横浜流星,広瀬すず" },
    { label: "LINE", href: "https://social-plugins.line.me/lineit/share?url=https://nanji.toho-movie.jp/" },
    { label: "Facebook", href: "https://www.facebook.com/share.php?u=https://nanji.toho-movie.jp/" },
  ];
  return (
    <div className="nj-close">
      <div style={{ display: "grid", gap: 14 }}>
        <Photo
          src={`${IMG}/top3/footer_bg_pc.jpg`}
          w={2000}
          h={1067}
          alt="霞む瀬戸内海にかかる橋"
          d={0}
          sizes="(min-width: 860px) 52vw, 100vw"
        />
        <Image
          className="nj-rise"
          style={{ ...rise(4), width: "100%", height: "auto" }}
          src={`${IMG}/top3/billing_pc.png`}
          width={1999}
          height={710}
          sizes="(min-width: 860px) 52vw, 100vw"
          alt="横浜流星　広瀬すず　松村北斗　中村アン　濱田岳　尾野真千子　木村佳乃　石田ゆり子　長谷川博己　原作：凪良ゆう『汝、星のごとく』（講談社文庫）　監督：藤井道人　脚本：安達奈緒子　音楽：大間々昂　主題歌：「夕星−ゆうづつ−」RADWIMPS"
        />
      </div>
      <div style={{ display: "grid", gap: "clamp(18px, 3vh, 32px)", alignContent: "center" }}>
        <h2 className="nj-h nj-rise" style={{ ...rise(1), fontSize: "clamp(30px, 3.6vw, 52px)" }}>
          大ヒット上映中
        </h2>
        <div className="nj-rise" style={{ ...rise(2), display: "grid", gap: 10, justifyItems: "start" }}>
          <Button asChild size="lg" className="h-14 rounded-none px-8 text-[16px] tracking-[0.16em] shadow-raised [font-family:var(--font-nj-mincho)]">
            <a href={THEATERS_URL} {...ext}>
              上映劇場を探す
              <ArrowUpRight aria-hidden />
            </a>
          </Button>
          <span className="nj-label">音声ガイド・日本語字幕対応（HELLO! MOVIE）</span>
        </div>
        <div className="nj-rise" style={{ ...rise(3), display: "grid", gap: 10 }}>
          <div className="nj-links nj-label" style={{ alignItems: "center" }}>
            <span>シェア</span>
            {share.map((s) => (
              <a key={s.label} href={s.href} {...ext} style={{ color: "var(--nj-evening)", textDecoration: "underline" }}>
                {s.label}
              </a>
            ))}
            <span style={{ marginLeft: 8 }}>公式SNS</span>
            <a href={SNS.x} {...ext}>X</a>
            <a href={SNS.instagram} {...ext}>Instagram</a>
            <a href={SNS.tiktok} {...ext}>TikTok</a>
          </div>
          <div className="nj-legal">
            <p>©2026「汝、星のごとく」製作委員会 ©凪良ゆう／講談社</p>
            <p className="nj-links">
              <a href="https://nanji.toho-movie.jp/" {...ext}>公式サイト</a>
              <a href="https://www.toho.co.jp/company/privacy-policy" {...ext}>個人情報保護ポリシー</a>
              <a href="https://www.toho.co.jp/company/cookie-policy" {...ext}>クッキーポリシー</a>
              {/* The 1:1 clone is not published on GitHub Pages. */}
              {process.env.NEXT_PUBLIC_PAGES !== "true" && <a href="/clone">複製版（公式サイトの再現）</a>}
            </p>
            <p>Denslab による非公式のデザインスタディです。映画『汝、星のごとく』の公式サイトではありません。</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export const SCENE_BODIES: ((props: { ctx: SceneCtx }) => ReactNode)[] = [
  Open,
  Story,
  Trailer,
  Cast,
  Music,
  Theaters,
];
