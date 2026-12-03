<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Clinic facts (name, phone, services) live in `src/lib/clinic.ts`; pages import them. Why: one place to update when the clinic sends real data.
- The booking form submits through `submitBooking` (`src/lib/booking.functions.ts`), which inserts into `booking_requests` with the admin client; the table has no anon/authenticated policies. Why: visitors are anonymous and must never read submissions.
- Booking input rules live in `src/lib/booking.ts` and are tested in `src/test/booking.test.ts`. Why: client and server validate with the same schema.
- Colours and radii follow Direction F tokens in `src/styles.css` (`primary` brand gold from the logo, `forest` dark surfaces, `emerald-deep` for darker gold text on light backgrounds; token names kept from the original direction). Why: light gold text on white fails contrast.
- No owner email on booking: no verified email domain exists. Why: sends would fail; add only after a domain is verified.
- Images that must work on external hosts are served from `public/images/`, not preview-only asset URLs. Why: Vercel does not provide Lovable's asset endpoint.
