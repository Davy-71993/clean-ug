import { Recycle, Trash2, Leaf } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 lg:p-8 font-body antialiased">
      <main className="w-full max-w-4xl mx-auto flex flex-col items-center gap-12 lg:gap-16">
        <header className="text-center space-y-4 animate-in fade-in-0 slide-in-from-top-8 duration-1000">
          <div className="inline-flex items-center justify-center gap-4">
             <Recycle className="w-12 h-12 text-primary" />
             <h1 className="text-5xl md:text-6xl font-bold font-headline tracking-tight">
               EcoForm
             </h1>
          </div>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
            Streamlining waste management for a cleaner, greener tomorrow.
            Our platform connects you with efficient and eco-friendly disposal solutions.
          </p>
        </header>

        <section className="w-full grid md:grid-cols-3 gap-8 text-center animate-in fade-in-0 slide-in-from-top-12 duration-1000 delay-200">
            <div className="flex flex-col items-center space-y-2">
                <div className="p-3 bg-accent rounded-full">
                    <Recycle className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="font-semibold text-lg">Recycle Better</h3>
                <p className="text-sm text-muted-foreground">Learn what and how to recycle to maximize your environmental impact.</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
                <div className="p-3 bg-accent rounded-full">
                    <Trash2 className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="font-semibold text-lg">Reduce Waste</h3>
                <p className="text-sm text-muted-foreground">Get tips and services to help you reduce your overall waste production.</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
                <div className="p-3 bg-accent rounded-full">
                    <Leaf className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="font-semibold text-lg">Live Sustainably</h3>
                <p className="text-sm text-muted-foreground">Join a community dedicated to sustainable living and protecting our planet.</p>
            </div>
        </section>

        <section id="contact" className="w-full flex justify-center animate-in fade-in-0 slide-in-from-top-16 duration-1000 delay-400">
          <ContactForm />
        </section>
      </main>
      <footer className="w-full max-w-4xl mx-auto text-center py-8 mt-12 animate-in fade-in-0 duration-1000 delay-600">
        <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} EcoForm. All rights reserved.</p>
      </footer>
    </div>
  );
}
