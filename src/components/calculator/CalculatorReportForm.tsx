import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  LEADMAGNET_COMPANY_FIELD,
  LEADMAGNET_EMAIL_FIELD,
  LEADMAGNET_FIRST_NAME_FIELD,
  LEADMAGNET_FORM_ACTION,
  getMailchimpHoneypotName,
} from "@/lib/constants";

const reportFormSchema = z.object({
  company: z.string().optional(),
  email: z.string().min(1, "Required").email("Invalid email"),
  firstName: z.string().min(1, "Required"),
});

type ReportFormValues = z.infer<typeof reportFormSchema>;

const FIELDS = [
  { name: "firstName", type: "text", autoComplete: "given-name", labelKey: "calculator.form.firstName" },
  { name: "email", type: "email", autoComplete: "email", labelKey: "calculator.form.email" },
  { name: "company", type: "text", autoComplete: "organization", labelKey: "calculator.form.company" },
] as const;

const buildPayload = (
  values: ReportFormValues,
  extraFields: Record<string, string>,
  action: string
) => {
  const payload = new FormData();
  payload.append(LEADMAGNET_EMAIL_FIELD, values.email);
  payload.append(LEADMAGNET_FIRST_NAME_FIELD, values.firstName);
  payload.append(LEADMAGNET_COMPANY_FIELD, values.company || "");
  Object.entries(extraFields).forEach(([key, value]) => payload.append(key, value));

  if (action.includes("list-manage.com")) {
    payload.append("subscribe", "Subscribe");
  }

  const honeypotName = getMailchimpHoneypotName(action);
  if (honeypotName) {
    payload.append(honeypotName, "");
  }

  return payload;
};

const postReport = async (values: ReportFormValues, extraFields: Record<string, string>) => {
  const action = LEADMAGNET_FORM_ACTION.replace(/&amp;/g, "&");
  if (!action) {
    return;
  }

  try {
    await fetch(action, {
      body: buildPayload(values, extraFields, action),
      method: "POST",
      mode: "no-cors",
    });
  } catch {
    // Keep UX moving even when provider response cannot be read.
  }
};

type CalculatorReportFormProps = {
  extraFields: Record<string, string>;
  onSubmitted: () => void;
};

export const CalculatorReportForm = ({ extraFields, onSubmitted }: CalculatorReportFormProps) => {
  const { t } = useLanguage();
  const form = useForm<ReportFormValues>({
    resolver: zodResolver(reportFormSchema),
    defaultValues: { company: "", email: "", firstName: "" },
  });

  const submitReport = async (values: ReportFormValues) => {
    await postReport(values, extraFields);
    onSubmitted();
  };

  return (
    <Form {...form}>
      <form
        className="space-y-3 rounded-lg border border-border bg-background p-4"
        onSubmit={(event) => {
          event.preventDefault();
          form.handleSubmit(submitReport)();
        }}
      >
        {FIELDS.map(({ name, type, autoComplete, labelKey }) => (
          <FormField
            key={name}
            control={form.control}
            name={name}
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    type={type}
                    autoComplete={autoComplete}
                    placeholder={t(labelKey)}
                    aria-label={t(labelKey)}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}
        <Button
          type="submit"
          size="lg"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          disabled={form.formState.isSubmitting}
        >
          {t("calculator.form.submit")}
        </Button>
        <p className="text-sm text-muted-foreground">{t("calculator.form.trust")}</p>
        <p className="text-sm text-muted-foreground">{t("calculator.form.privacy")}</p>
      </form>
    </Form>
  );
};
