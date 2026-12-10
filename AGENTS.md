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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Editable content (news, players, matches, fan messages) lives in Lovable Cloud tables; history, titles, gallery and arena copy live in `src/data/*.ts`. Why: only the first group changes week to week and is edited from `/admin`.
- Public reads go through `getSiteContent` (`src/lib/content.functions.ts`) with the server publishable client; admin writes use `requireSupabaseAuth` and rely on `has_role(..., 'admin')` RLS. Why: one enforcement point, no service-role key in app code.
- Every row has `is_demo`; pages show a "fictício" badge for demo rows. Why: the owner forbade presenting invented news, squads or results as real.
- Image values stored in the database are a key of `images` (`src/data/images.ts`) or an https URL, resolved with `resolveImage`. Why: asset URLs are build-time pointers.
- Site copy is Brazilian Portuguese; colors come from tokens in `src/styles.css` (black base, white primary, `brand` red for small accents only).
