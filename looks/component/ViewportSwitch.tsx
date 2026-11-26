import type { ReactNode } from "react";
import HomePage from "@quick/pages/HomePage";
import { QuickLayout } from "@quick/QuickLayout";

export function ViewportSwitch({ children }: { children: ReactNode }) {
  void children;
  return <QuickLayout><HomePage /></QuickLayout>;
}
