import { ServerInfo } from "./ServerInfo";
import { ThemedBox, ThemeProvider, ThemeToggle } from "./ThemeContext";

/** Server Component。Provider で包んだ中に、Server Component をそのまま置ける */
export function ContextDemo() {
  return (
    <ThemeProvider>
      <div className="space-y-2">
        <ThemeToggle />
        <ThemedBox>
          Context を読む Client Component の中に、Server Component を children で入れている
          <div className="mt-2 text-gray-900">
            <ServerInfo />
          </div>
        </ThemedBox>
      </div>
    </ThemeProvider>
  );
}
