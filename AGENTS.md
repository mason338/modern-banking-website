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
- Bank name lives in `src/lib/brand.ts` (`BANK_NAME`); use it instead of hard-coding the name so the client rename is one edit.
- Home page sections are split into `src/components/site/*`, matched to the client's reference screenshots.
- Dashboard sign-in is a demo with no server check (`src/lib/demo-session.ts`, browser-tab flag, `/dashboard` is `ssr: false`): the user chose "any login opens it" so the site works on Vercel with no environment variables; never put real account data behind it.
- Photos are plain image files in `src/assets` imported by path, not Lovable CDN `.asset.json` pointers, because the site is also hosted on Vercel where `/__l5e/` asset URLs do not exist.
