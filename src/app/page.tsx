import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { TranslationEngine } from '@/components/TranslationEngine';
import { ProjectDetails } from '@/components/ProjectDetails';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <TranslationEngine />
        <ProjectDetails />
      </main>
      <Footer />
    </div>
  );
}
