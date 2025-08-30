import { Camera, Activity, Users } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 lg:p-8 font-body antialiased">
      <main className="w-full max-w-4xl mx-auto flex flex-col items-center gap-12 lg:gap-16">
        <header className="text-center space-y-4 animate-in fade-in-0 slide-in-from-top-8 duration-1000">
          <div className="inline-flex items-center justify-center gap-4">
             <h1 className="text-5xl md:text-6xl font-bold font-headline tracking-tight">
               Clean-UG
             </h1>
          </div>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
            A community-powered platform for reporting improper waste disposal in your area. 
            Help keep Uganda clean by reporting issues directly to managing bodies like KCCA.
          </p>
        </header>

        <section className="w-full grid md:grid-cols-3 gap-8 text-center animate-in fade-in-0 slide-in-from-top-12 duration-1000 delay-200">
            <div className="flex flex-col items-center space-y-2">
                <div className="p-3 bg-accent rounded-full">
                    <Camera className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="font-semibold text-lg">Snap & Report</h3>
                <p className="text-sm text-muted-foreground">Easily report improper waste disposal by uploading a photo and location. Your report goes directly to the responsible authorities.</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
                <div className="p-3 bg-accent rounded-full">
                    <Activity className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="font-semibold text-lg">Track Progress</h3>
                <p className="text-sm text-muted-foreground">Stay updated on the status of your report and see when the issue is resolved by the managing body.</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
                <div className="p-3 bg-accent rounded-full">
                    <Users className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="font-semibold text-lg">Build a Cleaner Community</h3>
                <p className="text-sm text-muted-foreground">Join fellow residents in making your neighborhood a cleaner and healthier place to live for everyone.</p>
            </div>
        </section>

        <section id="contact" className="w-full flex justify-center animate-in fade-in-0 slide-in-from-top-16 duration-1000 delay-400">
          <ContactForm />
        </section>
      </main>
      <footer className="w-full max-w-4xl mx-auto text-center py-8 mt-12 animate-in fade-in-0 duration-1000 delay-600">
        <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Clean-UG. All rights reserved.</p>
      </footer>
    </div>
  );
}
