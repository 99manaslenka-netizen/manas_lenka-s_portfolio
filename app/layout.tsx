import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Manas Ranjan Lenka | Full Stack Software Developer",
  description: "Portfolio of Manas Ranjan Lenka — Full Stack Software Developer working with ASP.NET Core, SQL Server, microservices, frontend technologies, and DevOps practices.",
  openGraph: {
    title: "Manas Ranjan Lenka | Full Stack Software Developer",
    description: "Building dependable software for complex business problems.",
    type: "website"
  },
  keywords: ["Full Stack .NET Developer", "ASP.NET Core", "C#", "SQL Server", "Microservices", "Software Engineer"]
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#10131b"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body><ThemeProvider>{children}</ThemeProvider></body></html>;
}
