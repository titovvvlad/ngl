import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["cyrillic", "latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NetGrowthLab — Генерация горячих лидов для бизнеса",
  description:
    "Находим контакты людей, которые ищут ваших конкурентов. Обзваниваем ИИ-роботом и передаём горячих клиентов. В 2-5 раз дешевле контекстной рекламы.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${montserrat.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
