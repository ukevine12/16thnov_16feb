
"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import type { RootState } from "./store";

export default function ReduxAuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, loading } = useSelector(
    (state: RootState) => state.auth
  );

  const pathname = usePathname();
  const router = useRouter();

  const isLoginPage = pathname === "/login";

  useEffect(() => {
    if (loading) return;

    if (!isAuthenticated && !isLoginPage) {
      router.replace("/login");
    }

    if (isAuthenticated && isLoginPage) {
      router.replace("/home");
    }
  }, [loading, isAuthenticated, isLoginPage, router]);

  if (loading) {
    return <p>Checking authentication...</p>;
  }

  if (!isAuthenticated && !isLoginPage) {
    return null;
  }

  return <>{children}</>;
}
