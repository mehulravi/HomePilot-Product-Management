import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { initialState, type DemoState } from "@/lib/homepilot";
const Context = createContext<{
  state: DemoState;
  update: (change: Partial<DemoState>) => void;
  ready: boolean;
  storageError: boolean;
  reset: () => void;
} | null>(null);
export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(initialState);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("homepilot-v1");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (
          typeof parsed.budget === "number" &&
          Array.isArray(parsed.expenses) &&
          Array.isArray(parsed.visited) &&
          Array.isArray(parsed.chat)
        )
          setState({ ...initialState, ...parsed });
      }
    } catch {
      setStorageError(true);
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem("homepilot-v1", JSON.stringify(state));
      } catch {
        setStorageError(true);
      }
    }
  }, [state, ready]);
  return (
    <Context.Provider
      value={{
        state,
        ready,
        storageError,
        update: (change) => setState((s) => ({ ...s, ...change })),
        reset: () => setState({ ...initialState, alternative: [...initialState.alternative] }),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useDemo() {
  const context = useContext(Context);
  if (!context) throw new Error("DemoProvider required");
  return context;
}
