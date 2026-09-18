import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/contexts/LanguageContext";
import { FOUND_MONEY_UNBILLED_RATE } from "@/lib/constants";

interface FoundMoneyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const FoundMoneyDialog = ({ open, onOpenChange }: FoundMoneyDialogProps) => {
  const { t, language } = useLanguage();
  const [deliveries, setDeliveries] = useState(200);
  const [avgValue, setAvgValue] = useState(350);

  const annualLoss = useMemo(
    () => deliveries * avgValue * FOUND_MONEY_UNBILLED_RATE * 12,
    [deliveries, avgValue]
  );

  const formatted = new Intl.NumberFormat(language === "fr" ? "fr-CA" : "en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(annualLoss);

  const scrollToWhitepaper = () => {
    onOpenChange(false);
    document.getElementById("whitepaper")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">{t("foundMoney.title")}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div className="space-y-2">
            <Label htmlFor="found-deliveries">{t("foundMoney.deliveries")}</Label>
            <Input
              id="found-deliveries"
              type="number"
              min={1}
              value={deliveries}
              onChange={(e) => setDeliveries(Math.max(0, Number(e.target.value) || 0))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="found-avg">{t("foundMoney.avgValue")}</Label>
            <Input
              id="found-avg"
              type="number"
              min={1}
              value={avgValue}
              onChange={(e) => setAvgValue(Math.max(0, Number(e.target.value) || 0))}
            />
          </div>
          <p className="rounded-lg bg-primary/10 border border-primary/20 px-4 py-3 text-center font-semibold text-primary">
            {t("foundMoney.result").replace("{amount}", formatted)}
          </p>
          <Button
            type="button"
            className="w-full bg-primary hover:bg-primary/90"
            onClick={scrollToWhitepaper}
          >
            {t("foundMoney.cta")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
