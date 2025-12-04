import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Check, Heart } from "lucide-react";

const donationAmounts = [
  { value: 50, label: "$50" },
  { value: 150, label: "$150" },
  { value: 300, label: "$300" },
  { value: 1000, label: "$1,000" },
];

const amountDescriptions: Record<number, string> = {
  50: "Funds basic digital safety materials",
  150: "Provides cybersecurity course materials",
  300: "Pays for a training license",
  1000: "Sponsors a full scholarship",
};

const DonationForm = () => {
  const [frequency, setFrequency] = useState<"one-time" | "monthly">("one-time");
  const [selectedAmount, setSelectedAmount] = useState<number>(300);
  const [customAmount, setCustomAmount] = useState<string>("");

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (value: string) => {
    const numericValue = value.replace(/[^0-9]/g, "");
    setCustomAmount(numericValue);
    if (numericValue) {
      setSelectedAmount(parseInt(numericValue, 10));
    }
  };

  const displayAmount = customAmount || selectedAmount;
  const description = customAmount 
    ? "Your generous contribution makes an impact" 
    : amountDescriptions[selectedAmount] || "Your generous contribution makes an impact";

  return (
    <section className="section-spacing bg-muted/30">
      <div className="container-custom max-w-xl mx-auto">
        <div className="bg-card rounded-2xl shadow-xl border border-border/50 overflow-hidden">
          {/* Header */}
          <div className="p-8 pb-6">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-primary mb-2">
              Make a Secure Donation
            </h2>
            <p className="text-muted-foreground">
              Choose a one time gift or become a monthly defender.
            </p>
          </div>

          {/* Form Content */}
          <div className="px-8 pb-8 space-y-6">
            {/* Frequency Toggle */}
            <div>
              <p className="text-sm font-medium text-foreground mb-3">Choose an amount:</p>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant={frequency === "one-time" ? "default" : "outline"}
                  className={`h-11 font-button font-semibold ${
                    frequency === "one-time" 
                      ? "bg-amber-400 hover:bg-amber-500 text-foreground border-amber-400" 
                      : "border-border hover:bg-muted"
                  }`}
                  onClick={() => setFrequency("one-time")}
                >
                  One-time
                </Button>
                <Button
                  type="button"
                  variant={frequency === "monthly" ? "default" : "outline"}
                  className={`h-11 font-button font-semibold ${
                    frequency === "monthly" 
                      ? "bg-amber-400 hover:bg-amber-500 text-foreground border-amber-400" 
                      : "border-border hover:bg-muted"
                  }`}
                  onClick={() => setFrequency("monthly")}
                >
                  <Heart className="w-4 h-4 mr-2 text-destructive" />
                  Monthly
                </Button>
              </div>
            </div>

            {/* Amount Selection */}
            <div className="grid grid-cols-2 gap-3">
              {donationAmounts.map((amount) => (
                <Button
                  key={amount.value}
                  type="button"
                  variant="outline"
                  className={`h-12 font-button font-semibold text-lg transition-all ${
                    selectedAmount === amount.value && !customAmount
                      ? "bg-primary text-primary-foreground border-primary hover:bg-primary/90"
                      : "border-border hover:bg-muted hover:border-primary/50"
                  }`}
                  onClick={() => handleAmountSelect(amount.value)}
                >
                  {amount.label}
                </Button>
              ))}
            </div>

            {/* Custom Amount Input */}
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-semibold text-foreground">$</span>
              <Input
                type="text"
                placeholder="Other amount"
                value={customAmount}
                onChange={(e) => handleCustomAmountChange(e.target.value)}
                className="pl-9 h-14 text-xl font-semibold border-border focus:border-primary"
              />
            </div>

            {/* Description */}
            <p className="text-sm text-primary font-medium">{description}</p>

            {/* Tax Receipt Notice */}
            <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg">
              <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                You'll receive a tax receipt for making a donation.
              </p>
            </div>

            {/* Continue Button */}
            <Button
              size="lg"
              className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-button font-bold text-lg"
            >
              Continue →
            </Button>

            {/* Footer Note */}
            <p className="text-xs text-center text-muted-foreground">
              <span className="font-semibold">Did you know?</span> 100% of your donation goes to our mission!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonationForm;
