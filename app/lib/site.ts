import { formatPhone, telHref, smsHref } from "./phone";

/** The one place the number lives. Digits only — everything else is derived. */
const PHONE_DIGITS = "9733130027";

/**
 * The text branch earns its keep in a nail shop more than almost anywhere else:
 * clients arrive with a picture. Letting them send the set they want before they
 * sit down tells the tech whether it's a 45-minute gel or a two-hour sculpt, and
 * it is the one question a walk-in shop actually needs answered ahead of time.
 * Written in this shop's voice — plain, warm, South Orange.
 */
export const SMS_BODY =
  "Hi First Class! Sending a photo of the set I want — any openings today?";

export const site = {
  phone: formatPhone(PHONE_DIGITS),
  phoneHref: telHref(PHONE_DIGITS),
  smsHref: smsHref(PHONE_DIGITS, SMS_BODY),
  smsBody: SMS_BODY,
  address: "129 S Orange Ave, South Orange, NJ 07079",
};
