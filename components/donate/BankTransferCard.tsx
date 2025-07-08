import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { BankCard } from "./BankCard";

export function BankTransferCard() {
  return (
    <Card className="group relative overflow-hidden bg-gradient-to-br from-blue-500/10 to-blue-600/20 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-blue-200">
      <CardContent className="relative p-6 space-y-4">
        <div className="text-center">
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center text-2xl backdrop-blur-sm border border-white/20 mx-auto mb-3">
            🏦
          </div>
          
          <CardTitle className="text-xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors mb-2">
            Bank Transfer
          </CardTitle>
          
          <p className="text-sm text-gray-600">
            Direct bank transfer for secure donations.
          </p>
        </div>

        <div className="space-y-3">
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
