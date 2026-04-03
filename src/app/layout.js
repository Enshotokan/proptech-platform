export const metadata = {
  title: "منصة البناء — إدارة مشاريع البناء والترميم",
  description: "منصة رقمية لإدارة مشاريع البناء والترميم السكني في الكويت",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
