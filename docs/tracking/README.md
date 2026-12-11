# Website tracking

The site only pushes events to `window.dataLayer`. Google Tag Manager (GTM) holds every vendor tag.
With no environment variables set, no tracking tool loads and the privacy policy does not list any.

| Event | Fires when | Parameters |
| --- | --- | --- |
| `quote_form_success` | Formspree answers 2xx with `ok: true` | `event_id`, `form_id`, `form_location`, `service_needed` |
| `quote_form_error` | Formspree rejects the form or the network fails | `event_id`, `error_type` |
| `phone_click` | A phone link is tapped (not a completed call) | `link_location`, `event_id` |

`service_needed` is always `not_asked`, because the form has no service question.

Each quote email also carries `utm_*`, `gclid`, `fbclid`, `landing_page`, `referrer` and `event_id`.

## Turning tracking on

1. Publish the tags in GTM after owner approval.
2. In Vercel, set `NEXT_PUBLIC_GTM_ID` and `NEXT_PUBLIC_PRIVACY_VENDORS` (see `.env.example`), then redeploy.
   The build fails if the ID is a placeholder or if the tools are not listed.
3. Run the QA list in section 10 of the HQ work order.

To turn everything off, clear both variables and redeploy.
