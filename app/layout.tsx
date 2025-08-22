import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DoNote – Organize Your Tasks & Notes in One Place",
  description: `DoNote helps you stay productive by combining powerful to-do lists and note-taking in a clean, distraction-free 
  workspace.Easily jot down ideas, manage your tasks, add color categories, and keep everything organized in one place.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (    
    <html lang="en">
      <body suppressHydrationWarning className={`md:px-10 px-0 bg-gray-100 antialiased`}>
        {/* <Navbar/> */}
        {children}        
      </body>
    </html>
  );
}
