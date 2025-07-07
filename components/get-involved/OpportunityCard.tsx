import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function OpportunityCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center text-center gap-2 py-6">
        <div className="text-3xl mb-2">{icon}</div>
        <CardTitle className="mb-1">{title}</CardTitle>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
