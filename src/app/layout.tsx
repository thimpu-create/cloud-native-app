import "./globals.css";

export const metadata = {
  title: "My Cloud Native App",
  description: "A Next.js + FastAPI project",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
