import type { Metadata } from "next";
import { Changa } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import { cookies } from "next/headers";

const changa = Changa({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-changa",
});

export const metadata: Metadata = {
  title: "Aya's Dashboard",
  description: "Created to view patients information and their status",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {

  const cookieStore= await cookies();
  const defaultOpen=cookieStore.get("sidebar_state")?.value==="true"
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        changa.variable,
        "font-sans",
      )}
      suppressHydrationWarning
    >
      <body className="" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SidebarProvider defaultOpen={defaultOpen}>
            <AppSidebar />

            <main className="w-full">
              <Navbar />

              <div className="px-4">{children}</div>
            </main>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
