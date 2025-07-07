import { ServiceCard } from "@/components/services";

const services = [
  { title: "Sunday Worship", description: "10:00 AM – Uplifting worship and inspiring messages." },
  { title: "Bible Study", description: "Wednesdays 7:00 PM – Dive deeper into scripture together." },
  { title: "Youth Group", description: "Fridays 6:00 PM – Fun, faith, and friendship for teens." },
  { title: "Community Outreach", description: "Monthly events to serve and connect with our neighbors." },
];

export default function ServicesPage() {
  return (
    <main className="container mx-auto py-12">
      <h1 className="text-3xl font-bold mb-8 text-center">Our Services</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.title} title={service.title} description={service.description} />
        ))}
      </div>
    </main>
  );
}
