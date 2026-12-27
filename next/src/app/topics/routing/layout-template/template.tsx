import { Counter } from "./Counter";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      {/* template は子のセグメントが変わるたびに作り直されるので、この Counter の state は消える */}
      <Counter label="template の中" />
      {children}
    </div>
  );
}
