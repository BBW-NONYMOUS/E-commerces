import ContactInfoCards from '../features/contact/components/ContactInfoCards.jsx';
import ContactRequestForm from '../features/contact/components/ContactRequestForm.jsx';
import PageShell from '../components/layout/PageShell.jsx';
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

function ContactPage({ isEmbedded = false }) {
  return (
    <PageShell 
      as={isEmbedded ? 'section' : 'main'} 
      className={isEmbedded ? 'py-16' : 'py-12 lg:py-24'}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Section: Minimal & Impactful */}
        <header className="mb-16 max-w-3xl">
          <Badge variant="outline" className="mb-4 rounded-full border-teal-200 bg-teal-50 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400">
            Support Center
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Need help with an order?
          </h1>
          <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
            Whether it's a product question or a shipping update, our team is 
            ready to jump in. We typically respond within 24 hours.
          </p>
        </header>

        <Separator className="my-12 opacity-50" />

        {/* Layout: Two-Column Split */}
        <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
          
          {/* Left Column: Quick Contact Info */}
          <aside className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Contact Information</h2>
              <p className="mt-2 text-muted-foreground">
                Prefer a direct line? Reach out through our official channels.
              </p>
            </div>
            
            <div className="rounded-xl border bg-card/50 p-2 shadow-sm">
               <ContactInfoCards />
            </div>
          </aside>

          {/* Right Column: The Form */}
          <section className="relative rounded-2xl border bg-card p-6 shadow-lg sm:p-10">
            <div className="mb-8">
              <h3 className="text-xl font-medium">Send us a message</h3>
              <p className="text-sm text-muted-foreground">Fields marked with an asterisk are required.</p>
            </div>
            <ContactRequestForm />
          </section>
          
        </div>
      </div>
    </PageShell>
  );
}

export default ContactPage;