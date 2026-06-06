export const metadata = {
  title: "SyncUp",
  description: "Realtime coaching feed",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "sans-serif", margin: 0, background: "#f9f9f9" }}>
        {children}
      </body>
    </html>
  );
}
