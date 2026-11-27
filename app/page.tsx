import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Tracks from '@/components/sections/Tracks';
import Dates from '@/components/sections/Dates';
import Publish from '@/components/sections/Publish';
import Speakers from '@/components/sections/Speakers';
import Cta from '@/components/sections/Cta';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Tracks />
      <Dates />
      <Publish />
      <Speakers />
      <Cta />
    </>
  );
}
