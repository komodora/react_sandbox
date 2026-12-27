import Image from "next/image";

// 静的に import すると、幅・高さ・ぼかし用の小さな画像が、ビルド時に自動で入る
import landscape from "./landscape.png";

export function ImageDemo() {
  return (
    <Image
      src={landscape}
      alt="夕焼けの山"
      // 表示される幅の目安。ブラウザはこれを見て、ちょうどよい大きさの画像を選ぶ
      // 画面の幅が 1440px 以上ならコードと横に並んで半分ほど、それより狭いと本文の幅（最大 768px）になる
      sizes="(min-width: 1440px) 40vw, (min-width: 900px) 768px, 90vw"
      placeholder="blur"
      className="h-auto w-full rounded"
    />
  );
}
