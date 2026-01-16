import type { Metadata } from "next";
import { Host_Grotesk } from "next/font/google";
import Header from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";
import "./globals.css";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-host",
});

export const metadata: Metadata = {
  title: "Reprotech",
  description: "Next.js project",
};

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body className={`${hostGrotesk.variable} font-host`}>
//         <Header/>
//         {children}
//         <Footer/>
//       </body>
//     </html>
//   );
// }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${hostGrotesk.variable} font-host`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
