import { createContext, type ReactNode, use, useState } from "react";

import { Button } from "../../components/Button";
import { RenderCount } from "../../components/RenderCount";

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

export function SettingsContexts() {
  return (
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
  );
}
