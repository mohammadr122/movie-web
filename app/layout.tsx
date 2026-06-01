// layout.tsx
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const vazirmatnFont = Vazirmatn({
  weight: ["400"], 
  subsets: ["latin"], // ✅ درست
  variable: "--vazir-font",
  display: "swap" // ✅ لود سریع
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Toaster position="top-left" reverseOrder={false} />
      <head>
        <title>فیلم مووی</title>
      </head>
      <html lang="fa" dir="rtl">
        <body className={vazirmatnFont.className}>
          {" "}
          {/* ✅ روی body */}
          {children}
        </body>
      </html>
    </>
  );
}
