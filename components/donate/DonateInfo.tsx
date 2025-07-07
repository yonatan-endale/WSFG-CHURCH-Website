import { Card, CardContent, CardTitle } from "@/components/ui/card";

export function DonateInfo() {
  return (
    <Card className="mb-6">
      <CardContent>
        <CardTitle className="mb-2">How to Donate</CardTitle>
        <ul className="list-disc list-inside text-muted-foreground space-y-2">
          <li>Bank Transfer: 123-456789, Church Bank</li>
          <li>Mobile Money: 555-1234</li>
          <li>Online: <a href="#" className="underline hover:text-primary">Donate Online</a></li>
        </ul>
      </CardContent>
    </Card>
  );
}
