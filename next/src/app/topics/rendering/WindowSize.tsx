"use client";

// サーバーには window がないので、サーバーで描画するとここでエラーになる
const userAgentLength = window.navigator.userAgent.length;

export default function WindowSize() {
  return (
    <p className="text-sm">
      ブラウザでだけ描画した: 画面の幅 {window.innerWidth}px、user agent は {userAgentLength} 文字
    </p>
  );
}
