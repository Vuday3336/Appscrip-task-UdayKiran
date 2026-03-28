import "./globals.css";
import WishlistProvider from "./context/WishlistContext";

export const metadata = {
  title: "Product Listing Page",
  description: "Browse products with filters",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <WishlistProvider>
          {children}
        </WishlistProvider>
      </body>
    </html>
  );
}