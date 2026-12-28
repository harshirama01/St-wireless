import { EnquiryProvider } from '@/components/Enquiry';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Equipment from '@/components/Equipment';
import Spin from '@/components/Spin';
import Finder from '@/components/Finder';
import Stats from '@/components/Stats';
import Projects from '@/components/Projects';
import Company from '@/components/Company';
import LatestPosts from '@/components/LatestPosts';
import Quote from '@/components/Quote';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <EnquiryProvider>
      <Header />
      <main>
        <Hero />
        <Equipment />
        <Spin />
        <Finder />
        <Stats />
        <Projects />
        <Company />
        <LatestPosts />
        <Quote />
      </main>
      <Footer />
    </EnquiryProvider>
  );
}
