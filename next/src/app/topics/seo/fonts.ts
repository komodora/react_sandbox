import { Zen_Maru_Gothic } from "next/font/google";

// ビルド時にフォントを取得して、自分のサーバーから配る。表示のたびに Google へ問い合わせない
export const zenMaruGothic = Zen_Maru_Gothic({
  weight: "500",
  // 日本語の文字の範囲（subset）は用意されていないので、先読みはせず、使う文字の分だけ読み込ませる
  preload: false,
});
