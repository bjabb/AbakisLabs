import { ThemeProvider } from "../ThemeProvider";
import { ThemeToggle as ThemeToggleComponent } from "../ThemeToggle";

export default function ThemeToggle() {
  return (
    <ThemeProvider>
      <div className="p-4">
        <ThemeToggleComponent />
      </div>
    </ThemeProvider>
  );
}
