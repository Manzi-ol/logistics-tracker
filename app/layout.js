import "./globals.css";

export const metadata = {
  title: 'Logistics Tracker',
  description: 'A shipment tracker: create a consignment, generate a tracking code, search it, advance the status timeline and estimate delivery.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
