import Hero from '@/components/Hero';
import Atlas from '@/components/Atlas';
import Footer from '@/components/Footer';
import { ANTENNAS } from '@/data/antennas';

export default function Page() {
  return (
    <>
      <Hero />
      <Atlas antennas={ANTENNAS} />
      <Footer />
    </>
  );
}
