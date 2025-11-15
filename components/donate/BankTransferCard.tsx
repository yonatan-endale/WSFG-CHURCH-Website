import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { BankCard } from "./BankCard";

export function BankTransferCard() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-primary/5 to-primary/15 backdrop-blur-sm border border-primary/20 shadow-lg ring-1 ring-primary/10">
      <CardContent className="relative p-8 space-y-6">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/30 flex items-center justify-center text-4xl backdrop-blur-sm border border-primary/20 shadow-inner mx-auto">
            🏦
          </div>
          
          <div className="space-y-2">
            <CardTitle className="text-2xl font-bold text-foreground">
              Bank Transfer
            </CardTitle>
            
            <p className="text-muted-foreground leading-relaxed max-w-md mx-auto">
              Direct bank transfer for secure donations with detailed transaction records.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <BankCard
            bankName="Commercial Bank of Ethiopia"
            accountNumber="1000012345678"
            logoText="CBE"
          />
          <BankCard
            bankName="Abyssinia Bank"
            accountNumber="2000087654321"
            logoText="AB"
          />
          <BankCard
            bankName="Berhan Bank"
            accountNumber="3000056789012"
            logoText="BB"
          />
        </div>
      </CardContent>
    </Card>
  );
}
