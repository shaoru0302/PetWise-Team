<!--
This becomes YOUR project's README. When your project has a name:

    cp README.template.md README.md

…then fill every <placeholder>, delete these guidance comments, and land it
as a PR (a good first "docs rode along" PR). The starter's original README
always lives on in the template repo — you lose nothing by replacing it.
Everything not in <angle brackets> is already true of this codebase; keep it.
-->

# 🐾 PetWise

A pet-adoption readiness platform that helps potential adopters make responsible, compatibility-based adoption decisions.

**Live:** <https://petwise-web.delightfuldune-e5719f63.canadacentral.azurecontainerapps.io/>


https://drive.google.com/file/d/1A6jZ9V4Zu-41uj3abuUrZWICdBEImFL-/view?usp=drive_link

<!-- Optional but recommended: one screenshot or GIF of the thing working.
     A README with a picture gets read; a wall of text gets skimmed. -->

## What it does

<!-- One line per shipped feature, linking its spec — the spec is the full
     story, this list is the menu. Grows as features land. -->

- Users can create a lifestyle profile ([spec](docs/specs/profile/profile.md))
- Users can browse adoptable pets ([spec](docs/specs/pets/browse-pets.md))
- Users can view additional pet details, such as a description from the shelter and estimated costs ([spec](docs/specs/pets/pet-details-gallery.md))
- Users with a complete profile receive a compatibility score with each pet based on their own lifestyle ([spec](docs/specs/pets/pet-matching.md))
- Users can save their favorite pets ([spec](docs/specs/favorites/favorites.md))

## Run it locally

No Docker, no cloud account — everything runs from npm.

```bash
pnpm install
pnpm prisma:generate     # typed DB client
pnpm dev                 # web + worker + your own Postgres + Azurite
pnpm db:seed             # demo data (with dev running)
```

Check it worked: `http://localhost:3000/api/health` → `{"status":"ok","db":"ok"}`.
All commands: see `package.json` scripts, or `CONTRIBUTING.md` for the
pre-push set (`pnpm test && pnpm typecheck && pnpm build`).

### Create a user account
1. Create a Google OAuth client at https://console.cloud.google.com/auth/clients
   - Create a project first if necessary
   - Select Application type --> Web application
   - Choose a name of your preference
   - Add http://localhost:3000/api/auth/callback/google to Authorized redirect URIs
   - Click Create
   - Store the client secret in a safe place (you can only view it once)
2. Create a file called `.env.local`  in `apps/web based` on `.env.example`
3. From `apps/web`, run `npx auth secret` in your terminal
4. Check that `AUTH_SECRET` is written to `.env.local`
5. Add your Google client ID after `AUTH_GOOGLE_ID=` and your client secret after `AUTH_GOOGLE_SECRET=`
6. Set `AUTH_URL=http://localhost:3000`

## How it's built

```
apps/                           # deployable processes
├── web/                        #   Next.js app (the UI)
├── worker/                     #   background worker
├── db-server/                  #   dev-only Postgres host
└── migrate/                    #   migration CLI + seed script

packages/                       # shared libraries
├── db/                         #   Prisma schema + client + apply-migrations
├── services/                   #   Azure adapters (queue, storage, notify)
├── domain/                     #   Zod schemas + queries (web-only)
├── log/                        #   pino logger
└── auth/                       #   Auth.js with Google OAuth
```

The UI in `apps/web/` is where prospective adopters build a lifestyle profile, browse pets, view compatibility scores, and save their favorites. `packages/domain/` contains web-facing validation and user-scoped database queries, keeping that application logic out of the UI. `apps/web/` calls these functions, which use `packages/db/` to access PostgreSQL. Local development runs embedded PostgreSQL from `apps/db-server/`, while production uses Azure Database for PostgreSQL flexible server.

## Team

<!-- Who builds this. Link GitHubs. Your team charter has the roles. -->

- <Shaoru Wu-Zhu> — <@shaoru0302>
- <Edwin Alonso> — <@edwina429>
- <Kevin Harriot> — <@markyriott>
- <Lydia Zheng> — <@lydiZa>
- <Momoka Yonashiro> — <@momoka-0>
- <Sai Kaung San> — <@SaiChen22>

## Contributing

Workflow, ground rules, and the documentation system: [`CONTRIBUTING.md`](CONTRIBUTING.md).
Agent conventions (any harness): [`AGENTS.md`](AGENTS.md).

---

<sub>Built on the CTP C12 full-stack starter — Next.js · Prisma · Postgres · Azure.</sub>
