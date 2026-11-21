# Dr. Krizsan's Digital Twin

le tudnád másolni egy az egyben ezt az oldalt, úgy hogy az emailküldő form is működjön és legyen egy admin felület ami összegzi azokat, valamint, ahonnan a bejegyzésekel is létre lehet hozni a bloghoz:
https://www.drkrizsan.com/

A képeket majd én lecserélem ugyanezekre, én csináltam ezt is csak szeretném ha meglenne reactban

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/63973225-c7fe-4bbc-9c8a-b07086cf9b5c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Saját Supabase és kapcsolati űrlap email

1. A saját Supabase projekt URL-jét, publishable key-ét és szerveroldali secret key-ét add meg a futtatókörnyezet környezeti változóiban (`SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`). A service role/secret key csak szerveroldali titok lehet.
2. Linkeld a projektet, majd telepítsd az adatbázis sémát és az emailküldő Edge Functiont:

   ```sh
   npx supabase login
   npx supabase link --project-ref <sajat-project-ref>
   npx supabase db push
   npx supabase functions deploy contact-email
   ```

   Ha a korábbi adatbázis-migrációkat már kézzel futtattad a Dashboard SQL Editorában, futtasd le ott az új, még nem alkalmazott migrációkat is, köztük a `supabase/migrations/20261121102000_create_profiles_and_assign_first_admin.sql`, `supabase/migrations/20261121102500_create_blog_images_bucket.sql`, `supabase/migrations/20261121103000_recreate_blog_images_storage_policies.sql` és `supabase/migrations/20261121104000_make_blog_images_bucket_public.sql` fájlokat.

3. Hozz létre egy Resend-fiókot, igazold a küldő domaint, és hozz létre egy API-kulcsot. A Supabase Dashboard **Edge Functions → Secrets** részén állítsd be:
   - `RESEND_API_KEY`: a Resend API-kulcs
   - `RESEND_FROM_EMAIL`: igazolt domainhez tartozó feladói cím, például `Dr. Krizsán <office@drkrizsan.com>`
   - `CONTACT_TO_EMAIL`: `office@drkrizsan.com`
   - `CONTACT_EMAIL_FUNCTION_SECRET`: egy véletlenszerű, hosszú titok

   Ugyanezt a `CONTACT_EMAIL_FUNCTION_SECRET` értéket add meg a webalkalmazás szerveroldali környezeti változójaként is. A `RESEND_API_KEY` csak Supabase Secretként szerepeljen, ne a webalkalmazásban.

Az email-funkció csak a szerverről érkező, titkosított megosztott kulccsal hitelesített hívást fogad. A levélküldés sikertelenségekor a megkeresés az adatbázisban megmarad, és az űrlap ezt külön jelzi.

Az új regisztrációk a Supabase `auth.users` rekordja mellett automatikusan `public.profiles` sort és szerepkört is kapnak. Ha még nincs admin felhasználó, a legrégebbi meglévő (vagy újonnan regisztráló) felhasználó lesz az admin.

A `blog-images` bucket nyilvános olvasású, mert a blogképeket látogatók is megtekinthetik; feltölteni, módosítani és törölni továbbra is csak admin tud.
