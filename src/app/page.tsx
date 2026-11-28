import type { Metadata } from "next";
import { Shippori_Mincho_B1, Zen_Kaku_Gothic_New } from "next/font/google";
import { Cinema } from "@/components/sites/nanji-cinema/Cinema";

const mincho = Shippori_Mincho_B1({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  preload: false,
  display: "swap",
  variable: "--font-nj-mincho",
});

const gothic = Zen_Kaku_Gothic_New({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  preload: false,
  display: "swap",
  variable: "--font-nj-gothic",
});

export const metadata: Metadata = {
  title: "汝、星のごとく — Denslab デザインスタディ",
  description:
    "映画『汝、星のごとく』公式サイトを、予告編のように場面がつながる6つのシーンで描き直したワンページのデザインスタディ。",
  robots: { index: false, follow: false },
};

export default function Home() {
  return (
    <div className={`dens-nanji ${mincho.variable} ${gothic.variable}`}>
      <Cinema />
    </div>
  );
}
