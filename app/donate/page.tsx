import { DonateInfo } from "@/components/donate";

export default function DonatePage() {
  return (
    <main className="container mx-auto py-12 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8 text-center">Donate</h1>
      <DonateInfo />
      {/* Optional: Add a donation form here using shadcn/ui form components */}
    </main>
  );
}
