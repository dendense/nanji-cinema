"use client";

/* eslint-disable @next/next/no-img-element -- the source sizes intrinsic <img>s by percentage widths; next/image would change that box model. */

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import "./nanji.css";
import {
  A,
  BANNERS,
  CAST,
  NAV,
  ORIGINAL_COMMENT,
  SNS,
  SONG_COMMENT,
  SONG_PROFILE,
  SP_SLIDES,
  STAFF,
  THEATERS_URL,
  TRAILERS,
  type CastProfile,
} from "./content";
import { slideToggle, smoothScrollTo, useFade } from "./use-fade";

const pad = (n: number) => String(n).padStart(2, "0");
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export function NanjiPage() {
  const wrapRef = useRef<HTMLDivElement>(null);

  /* ---------- loader: visible 1s, then fades out over 1s ---------- */
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 1000);
    return () => window.clearTimeout(t);
  }, []);
  const loaderStyle = useFade(loading, 1000);

  /* ---------- menu ---------- */
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = useCallback(() => setMenuOpen((o) => !o), []);
  const menuBtnStyle = useFade(!menuOpen, 100);
  const menuBtn2Style = useFade(menuOpen, 100);
  const menuAllStyle = useFade(menuOpen, 300);

  /* ---------- page-top button: shown past 500px ---------- */
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.pageYOffset > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const pageTopStyle = useFade(showTop, 500, { display: "none" });

  /* ---------- ef-fade: toggled by viewport intersection ---------- */
  useEffect(() => {
    const root = wrapRef.current;
    if (!root) return;
    const targets = root.querySelectorAll(".ef-fade, .ef-fade2, .ef-fade_n");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.target.classList.toggle("fade", e.isIntersecting)),
      { threshold: 0.1 },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  /* ---------- in-page anchors: 700ms smooth scroll, no hash in URL ---------- */
  const onWrapClick = (e: MouseEvent<HTMLDivElement>) => {
    const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    e.preventDefault();
    const href = link.getAttribute("href") ?? "#";
    if (href === "#") {
      smoothScrollTo(0);
      return;
    }
    let target = document.querySelector<HTMLElement>(href);
    if (target && target.offsetHeight === 0) {
      target =
        document.querySelector<HTMLElement>(`${href}All`) ??
        document.querySelector<HTMLElement>(`${href}_all`) ??
        target;
    }
    if (target) smoothScrollTo(target.getBoundingClientRect().top + window.pageYOffset);
  };

  /* ---------- trailer tabs ---------- */
  const [trailer, setTrailer] = useState(0);

  /* ---------- mobile hero slider: 6s autoplay, tap left 30% = previous ---------- */
  const [slide, setSlide] = useState(0);
  const [sliderTick, setSliderTick] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => setSlide((s) => (s + 1) % SP_SLIDES.length), 6000);
    return () => window.clearInterval(t);
  }, [sliderTick]);
  const onSliderClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dir = e.clientX - rect.left < rect.width * 0.3 ? -1 : 1;
    setSlide((s) => (s + dir + SP_SLIDES.length) % SP_SLIDES.length);
    setSliderTick((n) => n + 1);
  };

  /* ---------- cast profiles ---------- */
  const [castOpen, setCastOpen] = useState<number | null>(null);
  useEffect(() => {
    document.documentElement.style.overflow = castOpen === null ? "" : "hidden";
  }, [castOpen]);

  /* ---------- SP accordions (staff / song / original) ---------- */
  const staffRefs = useRef<(HTMLDivElement | null)[]>([]);
  const songRef = useRef<HTMLDivElement>(null);
  const originalRef = useRef<HTMLDivElement>(null);

  return (
    <div id="wrap" ref={wrapRef} onClick={onWrapClick}>
      {/* LOADING */}
      <div id="loader-bg" style={loaderStyle}>
        <div className="loader" />
      </div>

      {/* NAV */}
      <div id="menuBtn" style={menuBtnStyle} onClick={toggleMenu} role="button" aria-label="メニューを開く" />
      <div id="menuBtn2" style={menuBtn2Style} onClick={toggleMenu} role="button" aria-label="メニューを閉じる" />
      <div id="menuBtntop" />
      <div id="menuAll" style={menuAllStyle}>
        <div id="menu">
          <ul>
            {NAV.map((n) => (
              <li key={n.label} className={n.wide ? "menu" : "nav_w_50"}>
                <a
                  href={n.href}
                  className={n.closesMenu ? "menuOff" : undefined}
                  onClick={n.closesMenu ? toggleMenu : undefined}
                  {...(n.external ? ext : {})}
                >
                  {n.label}
                </a>
              </li>
            ))}
            <li className="snsicon">
              <a href={SNS.x} {...ext}><img src={`${A}/images/sns/i_x.png`} width={30} alt="公式X" /></a>
              <a href={SNS.instagram} {...ext}><img src={`${A}/images/sns/i_instagram.png`} width={30} alt="公式Instagram" /></a>
              <a href={SNS.tiktok} {...ext}><img src={`${A}/images/sns/i_tiktok.png`} width={30} alt="公式TikTok" /></a>
            </li>
          </ul>
        </div>
        <div id="menuBG" />
      </div>

      {/* SNS */}
      <div id="snsAll">
        <div id="iX"><a href={SNS.x} {...ext} aria-label="公式X" /></div>
        <div id="iInstagram"><a href={SNS.instagram} {...ext} aria-label="公式Instagram" /></div>
        <div id="iTiktok"><a href={SNS.tiktok} {...ext} aria-label="公式TikTok" /></div>
      </div>

      <div id="content">
        <div id="mainAll" className="ef-fade_n">
          {/* MAIN PC */}
          <div id="main_pc">
            <h1 id="logo"><img src={`${A}/images/top3/logo.png`} width="100%" alt="映画『汝、星のごとく』" /></h1>
            <h2 id="roadshow2">
              <img src={`${A}/images/top3/roadshow2.png`} width="100%" alt="大ヒット上映中！凪良ゆう珠玉の一作を横浜流星×広瀬すずのW主演・監督：藤井道人で実写映画化！" />
            </h2>
            <h3 id="catch01"><img src={`${A}/images/top3/catch01.png`} width="100%" alt="愛する人のために、人生を誤りたい。" /></h3>
            <h3 id="catch02">
              <img src={`${A}/images/top3/catch02.png`} width="100%" alt="愛し合いながらも運命に翻弄され続けた15年ー これは、愛と選択の物語" />
            </h3>
            <h5 id="billing">
              <img
                src={`${A}/images/top3/main3_billing.png`}
                className="responsive-img"
                alt="横浜流星　広瀬すず　松村北斗　中村アン　濱田岳　尾野真千子　木村佳乃　石田ゆり子　長谷川博己　原作：凪良ゆう『汝、星のごとく』（講談社文庫）　監督：藤井道人　脚本：安達奈緒子　音楽：大間々昂　主題歌：「夕星−ゆうづつ−」RADWIMPS（Muzinto Records/EMI）"
              />
            </h5>
            <div id="fes_busan"><img src={`${A}/images/top3/fes_busan.png`} width="100%" alt="第31回 釜山国際映画祭 アジア映画の窓部門 正式出品" /></div>
            <div id="pg12"><img src={`${A}/images/top3/pg12.png`} width="100%" alt="PG-12" /></div>
            <div id="mainEffect" />
            <div id="mainImg" />
            <div id="bnrPcAll3">
              {BANNERS.map((b) => (
                <div className="bnrPcimg" key={b.pc}>
                  <a href={b.href}><img src={`${A}/images/bnr/${b.pc}`} width="100%" alt={b.alt} /></a>
                </div>
              ))}
            </div>
          </div>

          {/* MAIN SP */}
          <div id="main_sp">
            <div id="main_sp_img">
              <div className="slider-container" id="slider" onClick={onSliderClick}>
                {SP_SLIDES.map((id, i) => (
                  <div key={id} className={i === slide ? "slide active" : "slide"}>
                    {i === 0 && <div id="mainEffect" />}
                    <div id={id} />
                  </div>
                ))}
                <div className="dots" id="dotsContainer">
                  {SP_SLIDES.map((id, i) => (
                    <div key={id} className={i === slide ? "dot active" : "dot"} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div id="bnrSpAll">
            {BANNERS.map((b) => (
              <div className="bnrSpimg" key={b.sp}>
                <a href={b.href}><img src={`${A}/images/bnr/${b.sp}`} width="100%" alt={b.alt} /></a>
              </div>
            ))}
          </div>
        </div>

        {/* MOVIE */}
        <div id="movie" className="linkLabel" />
        <section id="movieAll">
          <div id="topmovarea">
            <div className="movie ef-fade_n">
              <div className="inner">
                <iframe
                  className="iframe"
                  src={`https://www.youtube.com/embed/${TRAILERS[trailer].id}?rel=0`}
                  title="映画『汝、星のごとく』予告映像"
                  allowFullScreen
                />
              </div>
              <ul className="tab_area">
                {TRAILERS.map((t, i) => (
                  <li className="tab_label" key={t.id}>
                    <a
                      href={`https://www.youtube.com/watch?v=${t.id}`}
                      className={i === trailer ? "moviechange active" : "moviechange"}
                      onClick={(e) => {
                        e.preventDefault();
                        setTrailer(i);
                      }}
                    >
                      <div className="menubtnpos">{t.label}</div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <div id="introduction" className="linkLabel" />
        <section id="intro_all">
          <h3 id="intro_title" className="ef-fade">INTRODUCTION</h3>
          <div id="intro_catch" className="ef-fade">
            <h4>
              <picture>
                <source media="(min-width: 769px)" srcSet={`${A}/images/about2/intro_catch200_pc.png`} />
                <img
                  src={`${A}/images/about2/intro_catch200_sp.png`}
                  className="responsive-img"
                  alt="累計200万部突破の本屋大賞受賞作。15年にわたる“あまりにも切ない”ラブストーリーを藤井道人監督と、横浜流星＆広瀬すずで映画化！"
                />
              </picture>
            </h4>
          </div>
          <div id="intro_txt">
            <p className="boxfade ef-fade">
              小説家・<span className="no-wrap">凪良ゆう</span>が2022年に発表した傑作恋愛小説『汝、星のごとく』。刊行直後から幅広い読者に熱烈に支持され、翌年には第20回本屋大賞を受賞。シリーズ累計発行部数200万部超を誇る人気作が、待望の映画化。瀬戸内と東京。遥か遠くに輝く夢と、無情に押し寄せる現実――。運命に翻弄された男女の15年にわたる愛と選択の物語を、日本を代表する俳優の<span className="no-wrap">横浜流星</span>と<span className="no-wrap">広瀬すず</span>が演じる。
            </p>
            <br />
            <p className="boxfade ef-fade">
              横浜は、本書と出会い「この物語を生きたい」と切望。<span className="no-wrap">凪良</span>に映画化への熱い想いを伝えた。パートナーとなる監督には「彼しかいない」と『正体』（24）で日本アカデミー賞最優秀主演男優賞＆最優秀監督賞をダブル受賞した盟友・<span className="no-wrap">藤井道人</span>に打診。そして「いまを生きる、多くの人々に届けたい」と企画に共鳴した製作チームに、NHK連続テレビ小説「おかえりモネ」（21）や「きのう何食べた？」シリーズの脚本家・<span className="no-wrap">安達奈緒子</span>も仲間に加わった。その熱は伝播し、同じく<span className="no-wrap">凪良ゆう</span>の原作『流浪の月』（22）で全身全霊の名演を見せた<span className="no-wrap">広瀬すず</span>が、もう一人の主人公を快諾。神がかり的な入り込みを見せた<span className="no-wrap">横浜</span>が演じる<ruby>櫂<rt className="txtWhite">かい</rt></ruby>と共に、繊細さと芯の強さが同居する<ruby>暁海<rt className="txtWhite">あきみ</rt></ruby>の心と生きざまを一針一針縫うかのように丹念に体現した。17歳から32歳――高校生から社会人まで、幸福も試練もたとえ遠く離れても時にすれ違い傷つけあっても、互いを想わずにはいられない恋人たちの真実を圧倒的なリアリティで魅せる。
            </p>
            <br />
            <p className="boxfade ef-fade">
              さらに、櫂と暁海を取り巻く人々にも最高峰のキャストが集結。<span className="no-wrap">松村北斗</span>、<span className="no-wrap">中村アン</span>、<span className="no-wrap">濱田岳</span>、<span className="no-wrap">尾野真千子</span>、<span className="no-wrap">木村佳乃</span>、<span className="no-wrap">石田ゆり子</span>、<span className="no-wrap">長谷川博己</span>らが激動の人生を見事に生ききり、人生の複雑さを多彩に示した。圧倒的に奥行きのある人物描写と目を奪われる映像美で、極上の人間ドラマを奏でる。
            </p>
          </div>
        </section>

        {/* STORY */}
        <div id="story" className="linkLabel" />
        <section id="story_all">
          <div id="photoAll01" className="ef-fade">
            <div id="photo01A" />
            <div id="photo01B" />
          </div>
          <div id="photoAll02" className="ef-fade">
            <div id="photo02A" />
            <div id="photo02B" />
          </div>
          <div id="story_catch" className="ef-fade">
            <h4>
              <picture>
                <source media="(min-width: 769px)" srcSet={`${A}/images/about2/story_catch_pc.png`} />
                <img
                  src={`${A}/images/about2/story_catch_sp.png`}
                  className="responsive-img"
                  alt="何度人生の岐路に立たされ、どれだけ選択を迫られても―― 宵闇を照らす夕星（ゆうづつ）のごとく心に在り続けた、あの人。"
                />
              </picture>
            </h4>
          </div>
          <h3 className="content_title ef-fade">STORY</h3>
          <div id="story_txt">
            <p className="boxfade ef-fade">美しい海と空が広がる、瀬戸内のとある島。</p>
            <p className="boxfade ef-fade">
              島に転校してきた男子高校生・<ruby>櫂<rt>かい</rt></ruby>（横浜流星）と、
              <span className="no-wrap">この島で育った<ruby>暁海<rt>あきみ</rt></ruby>（広瀬すず）。</span>
            </p>
            <p className="boxfade ef-fade">
              ともに家庭に恵まれず、孤独を抱える2人は、<span className="no-wrap">互いに唯一の心の支えとなり、恋に落ちる。</span>
            </p>
            <br />
            <p className="boxfade ef-fade">
              夢を掴むために上京する櫂と、<span className="no-wrap">家族のために島で働く暁海。</span>
            </p>
            <p className="boxfade ef-fade">
              そんな2人に、無情にも突き付けられる<span className="no-wrap">いくつもの“岐路”。</span>
            </p>
            <p className="boxfade ef-fade">15年の大恋愛の末に、2人のくだした決断とは。</p>
          </div>
          <div id="story_catch2" className="ef-fade">
            <h4><img src={`${A}/images/about2/story_catch2.png`} width="100%" alt="迷うたびに、星（あなた）を求めた" /></h4>
          </div>
        </section>

        {/* CAST */}
        <div id="cast" className="linkLabel" />
        <section id="cast_all">
          <div id="cast_main" className="ef-fade">
            <h3 className="cast_nm ef-fade">
              CAST &amp; <br className="pc" />
              CHARACTER
            </h3>
            {CAST.map((c, i) => (
              <div
                key={c.name}
                id={`cast_btn${pad(i + 1)}`}
                role="button"
                aria-label={`${c.name}／${c.roleRuby.text}${c.roleSuffix ?? ""} 役`}
                onClick={() => setCastOpen(i)}
              />
            ))}
          </div>
        </section>

        {CAST.map((c, i) => (
          <CastProfileView
            key={c.name}
            num={pad(i + 1)}
            cast={c}
            open={castOpen === i}
            onClose={() => setCastOpen(null)}
          />
        ))}

        {/* STAFF */}
        <div id="staff" className="linkLabel" />
        <section id="staff_all">
          <h3 className="content_title ef-fade">STAFF</h3>
          <div id="staff_box" className="ef-fade">
            {STAFF.map((s, i) => (
              <div className="staff_txtBlock" key={s.name}>
                <div className="staff_nm" onClick={() => slideToggle(staffRefs.current[i])}>
                  {s.name}
                  <span className="staff_nms"> ／ {s.role}</span>
                </div>
                <div
                  className="staff_txtall"
                  ref={(el) => {
                    staffRefs.current[i] = el;
                  }}
                >
                  <p className="staff_txt">
                    <span className="txt_mmm">comment</span>
                    <br />
                    {s.comment}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* THEME SONG */}
        <div id="song" className="linkLabel" />
        <section id="song_all">
          <h3 className="content_title ef-fade">THEME SONG</h3>
          <div id="song_box" className="ef-fade">
            <div className="song_img sp" />
            <p className="song_nm" onClick={() => slideToggle(songRef.current)}>
              <span className="fontS">［主題歌］</span> <br className="sp" />
              「夕星<span className="fontS">−ゆうづつ−</span>」RADWIMPS <br className="sp" />
              <span className="song_nms">（Muzinto Records / EMI）</span>
            </p>
            <div className="song_img pc" />
            <div className="song_txtall" ref={songRef}>
              <p className="song_txt">
                <span className="txt_mmm">profile</span>
                <br />
                {SONG_PROFILE}
                <span className="txt_mmm">comment</span>
                <br />
                {SONG_COMMENT}
              </p>
            </div>
          </div>
        </section>

        {/* ORIGINAL */}
        <div id="original" className="linkLabel" />
        <section id="original_all">
          <h3 className="content_title ef-fade">ORIGINAL</h3>
          <div id="original_box" className="ef-fade">
            <div id="original_img"><img src={`${A}/images/top/original_img.jpg`} width="100%" alt="原作小説" /></div>
            <div id="original_txtBlock">
              <p className="original_nm" onClick={() => slideToggle(originalRef.current)}>
                <span className="fontS">［原作］</span> <br className="sp" />
                凪良ゆう『汝、星のごとく』
                <br className="sp" />
                <span className="original_nms">（講談社文庫）</span>
              </p>
              <div className="original_txtall" ref={originalRef}>
                <p className="original_txt">
                  <span className="txt_mmm">comment</span>
                  <br />
                  {ORIGINAL_COMMENT}
                </p>
              </div>
              <div className="originalLinkBtn">
                <a href="https://www.kodansha.co.jp/book/products/0000413490" {...ext}>原作情報はこちら</a>
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer>
          <h5 id="billing_full" className="ef-fade">
            <picture>
              <source media="(min-width: 769px)" srcSet={`${A}/images/top3/billing_pc.png`} />
              <img src={`${A}/images/top3/billing_sp.png`} alt="" className="responsive-img" />
            </picture>
          </h5>
          <div id="hellomovie" className="ef-fade">
            <a href={THEATERS_URL} {...ext}>
              <img src={`${A}/images/bnr/hellomovie.png`} width={180} alt="本作品はHELLO! MOVIE方式による音声ガイド・日本語字幕に対応しています" />
            </a>
          </div>
          <div id="shareArea" className="ef-fade">
            <a
              href="https://x.com/intent/post?url=https://nanji.toho-movie.jp/&text=映画『汝、星のごとく』大ヒット上映中！&hashtags=汝星のごとく,横浜流星,広瀬すず"
              {...ext}
            >
              X POST
            </a>
            <a href="https://social-plugins.line.me/lineit/share?url=https://nanji.toho-movie.jp/" {...ext}>LINE SEND</a>
            <a className="btn-facebook" href="https://www.facebook.com/share.php?u=https://nanji.toho-movie.jp/" rel="nofollow noopener noreferrer" target="_blank">
              FB SHARE
            </a>
          </div>
          <div id="copyright" className="ef-fade">&copy;2026「汝、星のごとく」製作委員会 &copy;凪良ゆう／講談社</div>
          <div id="privacy" className="ef-fade">
            <a href="https://www.toho.co.jp/company/privacy-policy" {...ext}>個人情報保護ポリシー</a>
            <a href="https://www.toho.co.jp/company/cookie-policy" {...ext}>クッキーポリシー</a>
          </div>
        </footer>

        <div id="btnpagetop" style={pageTopStyle}>
          <a href="#">▲</a>
        </div>
      </div>
    </div>
  );
}

/** Full-screen profile: overlay fades in (700ms), then its content (700ms). */
function CastProfileView({
  num,
  cast,
  open,
  onClose,
}: {
  num: string;
  cast: CastProfile;
  open: boolean;
  onClose: () => void;
}) {
  const [mainOpen, setMainOpen] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setMainOpen(open), 700);
    return () => window.clearTimeout(t);
  }, [open]);
  const proStyle = useFade(open, 700);
  const mainStyle = useFade(mainOpen, 700);
  const img = `cast_pro_img${num}`;

  return (
    <div id={`cast_pro${num}`} className="cast_proall" style={proStyle}>
      <div className="cast_pro_main" style={mainStyle}>
        <div className={`${img} cast_pro_img sp`} />
        <p className="cast_pro_nm">
          {cast.name}
          <span className="cast_pro_nms">
            ／<span data-ruby={cast.roleRuby.ruby}>{cast.roleRuby.text}</span>
            {cast.roleSuffix}
            {" 役"}
          </span>
        </p>
        <div className="cast_pro_block">
          <div className={`${img} pc`} />
          <div className="cast_pro_txtall">
            <p className="cast_pro_mm">{cast.memo}</p>
            <p className="cast_pro_txt">
              <span className="txt_mmm">profile</span>
              <br />
              {cast.profile}
              <br />
              <br />
              <span className="txt_mmm">comment</span>
              <br />
              {cast.comment}
            </p>
          </div>
        </div>
        <div className="cast_pro_close" role="button" aria-label="閉じる" onClick={onClose} />
      </div>
    </div>
  );
}
