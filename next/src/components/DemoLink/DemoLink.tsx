import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

/** 別の URL にあるデモを開くリンク */
export function DemoLink<T extends string>({
  href,
  children,
}: {
  href: Route<T>;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-block rounded bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
    >
      {children}
    </Link>
  );
}

/** デモのページから、ネタのページに戻るリンク */
export function BackLink<T extends string>({
  href,
  children,
}: {
  href: Route<T>;
  children: ReactNode;
}) {
  return (
    <Link href={href} className="text-sm text-blue-700 hover:underline">
      ← {children}
    </Link>
  );
}
