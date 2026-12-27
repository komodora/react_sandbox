import { createContext, type ReactNode, use, useState } from "react";

import { Button } from "../../components/Button";
import { RenderCount } from "../../components/RenderCount";
import { TopicSection } from "../../components/TopicSection";
import sourceCode from "./ContextSection.tsx?raw";

type Settings = {
  userName: string;
  theme: string;
  setUserName: (name: string) => void;
};

// --- 1 つの Context にまとめた場合 ---

const SettingsContext = createContext<Settings | null>(null);

function useSettings() {
  const settings = use(SettingsContext);
  if (!settings) {
    throw new Error("SettingsProvider の中で使う");
  }
  return settings;
}

function SettingsProvider({ children }: { children: ReactNode }) {
  const [userName, setUserName] = useState("太郎");
  const theme = "light";
  return <SettingsContext value={{ userName, theme, setUserName }}>{children}</SettingsContext>;
}

function SingleUserName() {
  const { userName, setUserName } = useSettings();
  return (
    <div className="flex items-center gap-2">
      <Button onClick={() => setUserName(userName === "太郎" ? "花子" : "太郎")}>
        名前: {userName}
      </Button>
      <RenderCount />
    </div>
  );
}

function SingleTheme() {
  const { theme } = useSettings();
  return (
    <div className="flex items-center gap-2">
      テーマだけ使う: {theme} <RenderCount />
    </div>
  );
}

// --- Context を分けた場合 ---

const UserNameContext = createContext<{ userName: string; setUserName: (n: string) => void }>({
  userName: "",
  setUserName: () => {},
});
const ThemeContext = createContext("light");

function SplitProviders({ children }: { children: ReactNode }) {
  const [userName, setUserName] = useState("太郎");
  return (
    <UserNameContext value={{ userName, setUserName }}>
      <ThemeContext value="light">{children}</ThemeContext>
    </UserNameContext>
  );
}

function SplitUserName() {
  const { userName, setUserName } = use(UserNameContext);
  return (
    <div className="flex items-center gap-2">
      <Button onClick={() => setUserName(userName === "太郎" ? "花子" : "太郎")}>
        名前: {userName}
      </Button>
      <RenderCount />
    </div>
  );
}

function SplitTheme() {
  const theme = use(ThemeContext);
  return (
    <div className="flex items-center gap-2">
      テーマだけ使う: {theme} <RenderCount />
    </div>
  );
}

export function ContextSection() {
  return (
    <TopicSection
      source={{ fileName: "ContextSection.tsx", code: sourceCode }}
      title="Context：値が変わると、使っているコンポーネントがすべて再描画される"
      description={
        <>
          <p>
            左は、名前とテーマを 1 つの Context
            に入れている。名前を変えると、テーマしか使っていないコンポーネントまで再描画される。Context
            の値（オブジェクト）が丸ごと新しくなり、Context
            を読んでいるコンポーネントはすべて再描画されるため。
          </p>
          <p>
            右は、名前とテーマで Context を分けている。名前を変えても、テーマの Context
            を読んでいるコンポーネントは再描画されない。変わる頻度が違う値は Context
            を分けるか、後の節の外部ストアを使う。
          </p>
          <p>
            どちらの Provider も <code>children</code> を外から受け取っているので、Provider の state
            が変わっても、Context を読んでいないコンポーネントは再描画されない。
          </p>
        </>
      }
    >
      <div className="grid gap-3 md:grid-cols-2">
        <div className="space-y-2 rounded border border-gray-200 bg-white p-3">
          <p className="font-bold">1 つの Context</p>
          <SettingsProvider>
            <SingleUserName />
            <SingleTheme />
          </SettingsProvider>
        </div>
        <div className="space-y-2 rounded border border-gray-200 bg-white p-3">
          <p className="font-bold">Context を分ける</p>
          <SplitProviders>
            <SplitUserName />
            <SplitTheme />
          </SplitProviders>
        </div>
      </div>
    </TopicSection>
  );
}
