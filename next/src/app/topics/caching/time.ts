/** 表示用の時刻。秒まで出して、作り直されたかどうかを見分けられるようにする */
export function formatTime(date: Date) {
  return date.toLocaleTimeString("ja-JP", { timeZone: "Asia/Tokyo" });
}
