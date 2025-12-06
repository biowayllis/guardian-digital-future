import { useState } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const ZEFFY_FORM_URL = "https://www.zeffy.com/embed/donation-form/defenders-are-made-not-born";

const ZeffyDonate = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 to-accent/10 py-8">
        <div className="container-custom">
          <Button variant="ghost" asChild className="mb-4">
            <Link to="/donate">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Donate
            </Link>
          </Button>
          <h1 className="font-display font-bold text-3xl md:text-4xl text-center">
            Complete Your Donation
          </h1>
          <p className="text-center text-muted-foreground mt-2">
            Secure donation processing powered by Zeffy
          </p>
        </div>
      </div>

      {/* Zeffy Embed */}
      <div className="container-custom py-12">
        <div className="max-w-3xl mx-auto bg-card rounded-2xl shadow-xl overflow-hidden relative">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-card z-10">
              <div className="text-center">
                <Loader2 className="w-10 h-10 text-primary animate-spin mx-auto mb-4" />
                <p className="text-muted-foreground">Loading donation form...</p>
              </div>
            </div>
          )}
          <iframe
            src={ZEFFY_FORM_URL}
            title="Zeffy Donation Form"
            onLoad={() => setIsLoading(false)}
            style={{
              width: "100%",
              minHeight: "800px",
              border: "none",
            }}
            allow="payment"
          />
        </div>
        <p className="text-center text-sm text-muted-foreground mt-6">
          100% of your donation goes directly to our programs. Zeffy is a free platform for nonprofits.
        </p>
      </div>
    </div>
  );
};

export default ZeffyDonate;
