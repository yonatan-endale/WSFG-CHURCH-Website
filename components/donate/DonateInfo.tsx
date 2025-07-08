import { OnlineGivingCard } from "./OnlineGivingCard";
import { MobileMoneyCard } from "./MobileMoneyCard";
import { BankTransferCard } from "./BankTransferCard";
import { InPersonGivingCard } from "./InPersonGivingCard";
import { MailCheckCard } from "./MailCheckCard";
import { SpecialCampaignsCard } from "./SpecialCampaignsCard";

export function DonateInfo() {
  return (
    <div id="donation-methods" className="space-y-8">
      {/* Main donation methods grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 justify-around">
        <OnlineGivingCard />
        <MobileMoneyCard />
        <InPersonGivingCard />
        <MailCheckCard />
        <SpecialCampaignsCard />
      </div>
      
      {/* Bank transfer section - separate for better layout */}
      <div className="max-w-2xl mx-auto">
        <BankTransferCard />
      </div>
    </div>
  );
}
