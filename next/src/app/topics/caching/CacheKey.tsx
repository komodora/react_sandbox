import { cacheLife } from "next/cache";
import Link from "next/link";

import { formatTime } from "./time";

/** 引数（props）がキャッシュのキーになる。lang ごとに別々の結果が保存される */
async function Greeting({ lang }: { lang: "ja" | "en" }) {
  "use cache";
  cacheLife("hours");
  const text = lang === "ja" ? "こんにちは" : "Hello";
  return (
    <p className="rounded bg-white px-2 py-1 text-sm">
      {text}（lang={lang} の結果を {formatTime(new Date())} に作った）
    </p>
  );
}

/**
 * "use cache" の中では searchParams や cookies() を読めない。
 * キャッシュの外で値を取り出し、引数として渡す
 */
export async function LocalizedGreeting({
  searchParams,
}: {
  searchParams: PageProps<"/topics/caching">["searchParams"];
}) {
  const { lang } = await searchParams;
  return <Greeting lang={lang === "en" ? "en" : "ja"} />;
}

export function LangLinks() {
  return (
    <div className="flex gap-2">
      {(["ja", "en"] as const).map((lang) => (
        <Link
          key={lang}
          href={`/topics/caching?lang=${lang}`}
          scroll={false}
          className="rounded bg-gray-200 px-2 py-0.5 text-sm"
        >
          ?lang={lang}
        </Link>
      ))}
    </div>
  );
}
