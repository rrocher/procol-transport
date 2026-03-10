# Easy Mailchimp Integration - No Backend Required! 🎉

✅ **The form component is already configured!** You just need to set one environment variable.

This guide shows you the **easiest way** to integrate Mailchimp - **no backend API needed!**

## ✅ Quick Start (3 Steps)

1. Get your Mailchimp form action URL (see below)
2. Create `.env` file with `VITE_MAILCHIMP_FORM_ACTION=your-url`
3. Restart dev server and test!

**That's it!** No code changes needed - the component is ready! 🚀

---

## Option 1: Mailchimp Form Action URL (Recommended) ⭐

This is the simplest method - just use Mailchimp's built-in form endpoint! The component already supports this.

### Step 1: Get Your Mailchimp Form Action URL

1. Log in to [Mailchimp](https://mailchimp.com/)
2. Go to **Audience** → **Signup forms** → **Embedded forms**
3. Select your audience/list
4. Choose **Classic** or **Unstyled** form
5. Copy the **Form Action URL** (looks like: `https://yourusername.us1.list-manage.com/subscribe/post?u=xxxxx&id=xxxxx`)

### Step 2: Set Environment Variable

✅ **Good news!** The `ContactFormDialog.tsx` component is already configured to use Mailchimp's form action URL. You just need to set the environment variable!

Create `.env` file:

```env
VITE_MAILCHIMP_FORM_ACTION=https://yourusername.us1.list-manage.com/subscribe/post?u=xxxxx&id=xxxxx
```

**That's it!** No backend needed! 🎉

---

## Option 2: Mailchimp Embedded Form (Even Easier!) 🚀

Use Mailchimp's pre-built form directly in a modal.

### Step 1: Get Your Embedded Form Code

1. Go to **Audience** → **Signup forms** → **Embedded forms**
2. Select your audience
3. Choose **Classic** form style
4. Copy the HTML code

### Step 2: Create a Simple Component

Create `src/components/MailchimpForm.tsx`:

```tsx
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface MailchimpFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  formUrl: string;
}

export const MailchimpForm = ({ open, onOpenChange, formUrl }: MailchimpFormProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Contact Us</DialogTitle>
        </DialogHeader>
        <div className="mt-4">
          <iframe
            src={formUrl}
            width="100%"
            height="600"
            frameBorder="0"
            style={{ border: 'none', minHeight: '600px' }}
            title="Mailchimp Form"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};
```

### Step 3: Use It

```tsx
// In your components
import { MailchimpForm } from "@/components/MailchimpForm";

const [isFormOpen, setIsFormOpen] = useState(false);

<Button onClick={() => setIsFormOpen(true)}>
  Contact Us
</Button>

<MailchimpForm 
  open={isFormOpen} 
  onOpenChange={setIsFormOpen}
  formUrl="https://yourusername.us1.list-manage.com/subscribe/embed?u=xxxxx&id=xxxxx"
/>
```

**Pros:**
- ✅ Zero backend code needed
- ✅ Mailchimp handles everything
- ✅ Automatic validation
- ✅ GDPR compliance built-in
- ✅ Works immediately

**Cons:**
- ⚠️ Less customizable styling
- ⚠️ Form is in an iframe

---

## Option 3: Mailchimp Form Action with JSONP (Best of Both Worlds)

This gives you a custom form with Mailchimp's backend.

### Step 1: Get Form Action URL

Same as Option 1 - get your form action URL from Mailchimp.

### Step 2: Use JSONP for Cross-Origin

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  const MAILCHIMP_FORM_ACTION = import.meta.env.VITE_MAILCHIMP_FORM_ACTION;
  
  // Create form data
  const params = new URLSearchParams({
    EMAIL: formData.email,
    FNAME: formData.firstName,
    LNAME: formData.lastName,
    MMERGE3: formData.company,
    MMERGE4: formData.phone,
    MMERGE5: formData.message,
    b_xxxxx_xxxxx: '', // Hidden field from form action URL
  });

  // Use JSONP callback
  const script = document.createElement('script');
  script.src = `${MAILCHIMP_FORM_ACTION}&${params.toString()}&c=?`;
  
  window.mailchimpCallback = (data: any) => {
    if (data.result === 'success') {
      toast({
        title: t("form.success.title"),
        description: t("form.success.description"),
      });
      setFormData({ firstName: "", lastName: "", email: "", company: "", phone: "", message: "" });
      onOpenChange(false);
    } else {
      toast({
        title: t("form.error.title"),
        description: data.msg || t("form.error.description"),
        variant: "destructive",
      });
    }
    document.body.removeChild(script);
    delete window.mailchimpCallback;
  };

  script.src = script.src.replace('c=?', 'c=mailchimpCallback');
  document.body.appendChild(script);
};
```

---

## Comparison

| Method | Difficulty | Customization | Backend Needed | Status |
|--------|-----------|---------------|----------------|--------|
| **Form Action URL** ⭐ | ⭐ Easy | ✅ Full | ❌ No | ✅ **Ready to use!** |
| **Embedded Form** | ⭐⭐ Very Easy | ⚠️ Limited | ❌ No | Available |
| **Backend API** | ⭐⭐⭐ Hard | ✅ Full | ✅ Yes | Not needed |
| **JSONP** | ⭐⭐ Medium | ✅ Full | ❌ No | Available |

**Recommended:** Use **Form Action URL** - it's already configured in the component!

---

## Quick Setup (No Backend Required!)

The form component is already configured! Just follow these 3 steps:

### Step 1: Get Your Mailchimp Form Action URL

1. Log in to [Mailchimp](https://mailchimp.com/)
2. Go to **Audience** → **Signup forms** → **Embedded forms**
3. Select your audience/list
4. Choose **Classic** or **Unstyled** form
5. Look at the HTML code and find the `<form action="...">` attribute
6. Copy that URL (looks like: `https://yourusername.us1.list-manage.com/subscribe/post?u=xxxxx&id=xxxxx`)

### Step 2: Create `.env` File

In your project root (`procol-landing-page-refresh/`), create a file named `.env`:

```env
VITE_MAILCHIMP_FORM_ACTION=https://airtikerama.us13.list-manage.com/subscribe/post?u=698fe73dd8fd85c9428f9fa90&id=a06ad4914f&f_id=008891ebf0
```

**Your form action URL is already configured above!** Just copy it to your `.env` file.

**Note:** Make sure to use `&` (not `&amp;`) in the URL when pasting into `.env`.

### Step 3: Restart Dev Server

If your dev server is running, restart it to load the new environment variable:

```bash
# Stop the server (Ctrl+C) and restart
npm run dev
```

### Step 4: Test!

1. Click "Réserver une démo" or "Nous contacter" button
2. Fill out the form
3. Submit
4. Check your Mailchimp audience to verify the contact was added

**That's it!** No backend needed! 🎉

---

## How It Works

The `ContactFormDialog.tsx` component automatically:
- ✅ Detects `VITE_MAILCHIMP_FORM_ACTION` environment variable
- ✅ Submits form data directly to Mailchimp
- ✅ Handles all form fields (name, email, company, phone, message)
- ✅ Shows success/error messages
- ✅ Works without any backend API

The form uses Mailchimp's native form endpoint, so no server-side code is required!

---

## Adding Custom Fields (Company & Message)

Your current Mailchimp configuration has:
- ✅ EMAIL (MERGE0)
- ✅ FNAME (MERGE1) 
- ✅ LNAME (MERGE2)
- ✅ ADDRESS (MERGE3)
- ✅ PHONE (MERGE4)

The form also collects **Company** and **Message**, but these aren't currently saved to Mailchimp. To save them:

### Option 1: Add Custom Merge Fields in Mailchimp

1. Go to **Audience** → **Settings** → **Audience fields and |MERGE| tags**
2. Click **"Create a new field"**
3. Add **Company** field:
   - Field label: "Company"
   - Data type: "Text"
   - Note the merge tag (e.g., `MERGE5` or `MERGE6`)
4. Add **Message** field:
   - Field label: "Message"
   - Data type: "Text" or "Multiline text"
   - Note the merge tag (e.g., `MERGE6` or `MERGE7`)

### Option 2: Update the Form Code

After creating the fields, update `ContactFormDialog.tsx` to use the correct merge tags:

```typescript
// Replace MERGE5 and MERGE6 with your actual merge tags
if (formData.company) {
  formDataToSubmit.append('MERGE5', formData.company); // Use your Company merge tag
}
if (formData.message) {
  formDataToSubmit.append('MERGE6', formData.message); // Use your Message merge tag
}
```

**Note:** If you don't add these fields, the form will still work - it just won't save Company and Message to Mailchimp. The other fields (Email, First Name, Last Name, Phone) will be saved correctly.

