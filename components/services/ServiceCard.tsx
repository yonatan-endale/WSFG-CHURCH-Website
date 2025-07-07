import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function ServiceCard({ title, description }: { title: string; description: string }) {
  return (
    <Card>
      <CardContent>
        <CardTitle className="mb-2">{title}</CardTitle>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
