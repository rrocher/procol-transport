import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  LEADMAGNET_FORM_ACTION,
  LEADMAGNET_EMAIL_FIELD,
  LEADMAGNET_REDIRECT_BASE,
  getThankYouPath,
  getMailchimpHoneypotName,
} from "@/lib/constants";
import { useLanguage } from "@/contexts/LanguageContext";

const whitepaperSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
});

type WhitepaperFormValues = z.infer<typeof whitepaperSchema>;

interface WhitepaperSignupFormProps {
  variant?: "inline" | "modal";
  onSuccess?: () => void;
}

export const WhitepaperSignupForm = ({
  variant = "inline",
  onSuccess,
}: WhitepaperSignupFormProps) => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement>(null);

  const form = useForm<WhitepaperFormValues>({
    resolver: zodResolver(whitepaperSchema),
    defaultValues: { email: "" },
  });

  const thankYouUrl =
    LEADMAGNET_REDIRECT_BASE.length > 0
      ? `${LEADMAGNET_REDIRECT_BASE.replace(/\/$/, "")}${getThankYouPath(language)}`
      : getThankYouPath(language);

  const handleValidSubmit = () => {
    if (LEADMAGNET_FORM_ACTION && formRef.current) {
      const emailValue = form.getValues("email");
      const emailInput = formRef.current.elements.namedItem(
        LEADMAGNET_EMAIL_FIELD
      ) as HTMLInputElement | null;
      if (emailInput && emailValue) {
        emailInput.value = emailValue;
      }
      formRef.current.submit();
    } else {
      onSuccess?.();
      navigate(getThankYouPath(language));
    }
  };

  const hasFormAction = LEADMAGNET_FORM_ACTION.length > 0;
  const isMailchimp = LEADMAGNET_FORM_ACTION.includes("list-manage.com");
  const mailchimpHoneypot = getMailchimpHoneypotName(LEADMAGNET_FORM_ACTION);

  return (
    <Form {...form}>
      <form
        ref={formRef}
        action={LEADMAGNET_FORM_ACTION || "#"}
        method="post"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit(handleValidSubmit)();
        }}
        className="space-y-4"
      >
        <p className="text-sm text-muted-foreground">{t("whitepaper.emailHint")}</p>
        {hasFormAction && (
          <>
            {!isMailchimp && (
              <input type="hidden" name="redirect" value={thankYouUrl} />
            )}
            {isMailchimp && (
              <input type="hidden" name="subscribe" value="Subscribe" />
            )}
            {mailchimpHoneypot && (
              <input
                type="text"
                name={mailchimpHoneypot}
                tabIndex={-1}
                autoComplete="off"
                value=""
                readOnly
                aria-hidden
                className="absolute -left-[5000px] w-px h-px overflow-hidden"
                style={{ position: "absolute", left: "-5000px" }}
              />
            )}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("whitepaper.emailLabel")}</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder={t("whitepaper.emailPlaceholder")}
                      autoComplete="email"
                      className="h-11"
                      {...field}
                      name={LEADMAGNET_EMAIL_FIELD}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              size={variant === "modal" ? "default" : "lg"}
              className="w-full sm:w-auto"
            >
              {t("whitepaper.cta")}
            </Button>
            <p className="text-sm text-muted-foreground">{t("whitepaper.trust")}</p>
            <p className="text-sm text-muted-foreground">{t("calculator.form.privacy")}</p>
          </>
        )}
        {!hasFormAction && (
          <>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("whitepaper.emailLabel")}</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder={t("whitepaper.emailPlaceholder")}
                      autoComplete="email"
                      className="h-11"
                      {...field}
                      name="email"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              size={variant === "modal" ? "default" : "lg"}
              className="w-full sm:w-auto"
            >
              {t("whitepaper.cta")}
            </Button>
            <p className="text-sm text-muted-foreground">{t("whitepaper.trust")}</p>
            <p className="text-sm text-muted-foreground">{t("calculator.form.privacy")}</p>
          </>
        )}
      </form>
    </Form>
  );
};
