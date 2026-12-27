import { zenMaruGothic } from "./fonts";

export function FontDemo() {
  return (
    <div className="space-y-1 text-lg">
      <p>いつものフォント: 吾輩は猫である。Hello, Next.js!</p>
      <p className={zenMaruGothic.className}>Zen Maru Gothic: 吾輩は猫である。Hello, Next.js!</p>
    </div>
  );
}
