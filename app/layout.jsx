import "./globals.css";

export const metadata = {
  title: "Harbor Notes — calm notes for small teams",
  description:
    "Harbor Notes keeps meeting notes, decisions and links in one quiet place.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
