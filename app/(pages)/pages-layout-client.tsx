"use client";

import Footer from "@/shared/components/footer";
import { usePathname } from "next/navigation";
import { Toaster } from "sonner";

export default function PagesLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const normalizedPath =
    pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const footerHidden = ["/", "/sign-in", "/sign-up", "/add-entry"].includes(
    normalizedPath,
  );

  return (
    <>
      <Toaster
        position="top-center"
        richColors
        closeButton
        duration={4000}
        toastOptions={{
          className: "rounded-xl shadow-lg",
          style: { background: "#18181b", color: "#fff" },
        }}
      />
      <div className={footerHidden ? "" : "pb-24"}>{children}</div>
      <Footer />
    </>
  );
}
