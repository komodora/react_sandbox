import { useSyncExternalStore } from "react";

/** メディアクエリに合うかどうかを返し、画面の幅が変わると追従する */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (listener) => {
      const mediaQuery = window.matchMedia(query);
      mediaQuery.addEventListener("change", listener);
      return () => mediaQuery.removeEventListener("change", listener);
    },
    () => window.matchMedia(query).matches,
  );
}
