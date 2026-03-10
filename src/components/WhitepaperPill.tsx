import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { WhitepaperSignupForm } from "@/components/WhitepaperSignupForm";
import { BookOpen, X } from "lucide-react";

interface WhitepaperPillProps {
  onDismiss: () => void;
}

export const WhitepaperPill = ({ onDismiss }: WhitepaperPillProps) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const handleSuccess = () => {
    setOpen(false);
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-1 animate-in fade-in slide-in-from-bottom-4 duration-300">
        <Button
          size="lg"
          onClick={() => setOpen(true)}
          className="rounded-full shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold pl-5 pr-5"
        >
          <BookOpen className="mr-2 h-4 w-4" />
          {t("whitepaper.pill")}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onDismiss}
          className="rounded-full h-9 w-9 shrink-0 bg-background/90 border border-border shadow"
          aria-label="Dismiss"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{t("whitepaper.headline")}</DialogTitle>
          </DialogHeader>
          <WhitepaperSignupForm variant="modal" onSuccess={handleSuccess} />
          <p className="text-sm text-muted-foreground mt-2">
            {t("whitepaper.trust")}
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
};
