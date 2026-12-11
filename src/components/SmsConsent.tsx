import { Link } from "@tanstack/react-router";

interface SmsConsentFieldProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

/** Optional SMS consent checkbox — unchecked by default, not required. */
export function SmsConsentField({ checked, onChange }: SmsConsentFieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="flex items-start gap-2.5 cursor-pointer">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 w-4 h-4 rounded border-input text-accent focus:ring-accent shrink-0"
        />
        <span className="text-xs text-muted-foreground leading-relaxed">
          I agree to receive text messages from Morocco Flawless Travel about my trip inquiry,
          itinerary and booking. Message frequency varies. Message and data rates may apply. Reply
          STOP to opt out or HELP for help. Consent is not a condition of purchase. See our{" "}
          <Link to="/privacy-policy" className="text-accent underline hover:no-underline">
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link to="/terms" className="text-accent underline hover:no-underline">
            Terms & Conditions
          </Link>
          .
        </span>
      </label>
    </div>
  );
}

/** Small text below the submit button linking to Privacy Policy and Terms. */
export function FormSubmitNotice() {
  return (
    <p className="text-center text-[11px] text-muted-foreground">
      By submitting this form, you agree to our{" "}
      <Link to="/privacy-policy" className="text-accent underline hover:no-underline">
        Privacy Policy
      </Link>{" "}
      and{" "}
      <Link to="/terms" className="text-accent underline hover:no-underline">
        Terms & Conditions
      </Link>
      .
    </p>
  );
}
