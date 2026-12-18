import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountView } from "./AccountView";

export const metadata: Metadata = { title: "Mi cuenta" };

export default function CuentaPage() {
  return (
    <Suspense fallback={<div className="h-screen" />}>
      <AccountView />
    </Suspense>
  );
}
