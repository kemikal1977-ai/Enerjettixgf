
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Outfit } from 'next/font/google';

const outfit = Outfit({ subsets: ['latin'] });

export const metadata = {
  title: 'Enerjettix • Get.Fit',
  description: 'One-on-one online coaching with Nathan Wilkes of Wilkes Power Training.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
