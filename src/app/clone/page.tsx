import type { Metadata } from "next";
import { NanjiPage } from "@/components/sites/nanji/NanjiPage";

const description =
  "大ヒット上映中！凪良ゆう珠玉の一作を横浜流星×広瀬すずのW主演・監督：藤井道人で実写映画化！";

export const metadata: Metadata = {
  title: "映画『汝、星のごとく』公式サイト",
  description,
  openGraph: {
    title: "映画『汝、星のごとく』公式サイト",
    description,
    siteName: "映画『汝、星のごとく』公式サイト",
    type: "video.movie",
    images: "/sites/nanji/images/og4.png",
  },
  twitter: { card: "summary_large_image", site: "@nanji_movie" },
};

/** The faithful clone of https://nanji.toho-movie.jp/ (baseline for the redesign at /). */
export default function ClonePage() {
  return (
    <>
      {/* Same Google Fonts request as the source page; the ported CSS names
          "Noto Sans JP" / "Noto Serif JP" literally. React hoists it into <head>. */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        rel="stylesheet"
        precedence="default"
        href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@100..900&family=Noto+Serif+JP:wght@200..900&display=swap"
      />
      <NanjiPage />
    </>
  );
}
