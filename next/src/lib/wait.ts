/** 遅いデータの取得を真似るために、指定した時間だけ待つ */
export function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}
