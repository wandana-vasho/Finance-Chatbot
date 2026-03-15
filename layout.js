
import "../styles/globals.css";

export const metadata = {
  title: "AI Finance Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
      </body>
    </html>
  );
}
