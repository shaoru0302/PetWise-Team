# Production deployment may be unhealthy after a release

**Use when:** a new PetWise production revision has been deployed, or production availability, authentication, database connectivity, mobile access, logging, cold-start behavior, and rollback readiness need to be verified.

**Last drilled:** November 10, 2026 — health, HTTPS, sign-in, session persistence, two-user isolation, mobile access, cold start, and logs passed; rollback was blocked because only one revision existed.

## Before you start

- Sign in to Azure CLI with access to resource group `petwise-rg`.
- Verify access to the PetWise production URL:
  `https://petwise-web.delightfuldune-e5719f63.canadacentral.azurecontainerapps.io`
- Verify access to two Google test accounts for the two-user isolation check.
- Verify access to Azure Container Apps logs.
- Do not print or copy production secret values into this runbook.
- Blast radius: authentication, traffic, and production users may be affected if a rollback is performed.

## Steps

1. Open:
   `https://petwise-web.delightfuldune-e5719f63.canadacentral.azurecontainerapps.io/api/health`

   Verify the response is:

   ```json
   {"status":"ok","db":"ok"}
   ```

2. Open:
   `https://petwise-web.delightfuldune-e5719f63.canadacentral.azurecontainerapps.io`

   Verify the browser uses HTTPS and shows no certificate warning.

3. Sign in with a production Google test account.

   Verify the authenticated homepage loads.

4. Refresh the page.

   Verify the same user remains signed in.

5. Open the production site in a second browser, private window, or mobile device.

6. Sign in with a second Google test account.

   Verify the second account signs in successfully.

7. Compare both authenticated sessions.

   Verify each session shows the correct user and does not switch to the other account.

8. Check user-specific data for both accounts.

   Verify one user's profile or saved data does not appear in the other user's session.

9. Open the production site on a mobile device.

   Verify the homepage, sign-in flow, and authenticated page load successfully.

10. Stop sending traffic to the production site and allow the Container App to scale to zero.

11. Run:

   ```bash
   az containerapp replica list \
     --name petwise-web \
     --resource-group petwise-rg \
     --output table
   ```

   Verify no replica is listed before continuing.

12. Open the production URL and measure the time until the homepage is usable.

   Record the observed cold-start time in the PR or drill notes.

13. Run:

   ```bash
   az containerapp logs show \
     --name petwise-web \
     --resource-group petwise-rg \
     --type console \
     --tail 50
   ```

   Verify the command connects to the production container and returns application logs.

14. Run:

   ```bash
   az containerapp revision list \
     --name petwise-web \
     --resource-group petwise-rg \
     --output table
   ```

   Verify the active revision is healthy.

15. Identify the previous known-good revision.

   If no previous revision exists, record the rollback drill as blocked and stop the rollback portion of this runbook.

16. Record the current active revision name before changing traffic.

17. ⚠ **Traffic-impacting step:** shift production traffic to the previous known-good revision using the approved Azure Container Apps revision procedure.

   Do not continue if the previous revision has not been identified as known-good.

18. Open:

   `https://petwise-web.delightfuldune-e5719f63.canadacentral.azurecontainerapps.io/api/health`

   Verify the previous revision serves:

   ```json
   {"status":"ok","db":"ok"}
   ```

19. Open the production homepage.

   Verify the application loads and authentication still works.

20. Restore production traffic to the intended current revision after the rollback drill.

21. Repeat the health check.

   Verify the intended production revision is healthy.

## Verify it worked

Run:

```bash
az containerapp revision list \
  --name petwise-web \
  --resource-group petwise-rg \
  --output table
```

Verify:

- the intended revision is active and healthy;
- `/api/health` returns `{"status":"ok","db":"ok"}`;
- the production URL loads over HTTPS;
- production sign-in succeeds;
- a refreshed session remains authenticated;
- two users remain isolated;
- mobile access succeeds;
- Azure logs are readable;
- the cold-start time has been recorded;
- the rollback drill either succeeded or has a documented blocking reason.

## If this didn't work

- Stop if `/api/health` reports a database error.
- Check Azure Container Apps console logs before changing production configuration.
- Do not expose `AUTH_SECRET`, database credentials, Google OAuth secrets, or Resend API keys in logs, issues, screenshots, or PR comments.
- If authentication fails, identify the first `[auth][error]` entry in the production logs before changing configuration.
- If rollback cannot be performed because no previous revision exists, record the drill as blocked and repeat it after a second production revision is available.
- Stop and get help from the team or instructor if the known-good revision cannot be identified. Do not improvise a destructive database or infrastructure change.

## Related

- Production health endpoint: `/api/health`
- Production deployment workflow: `.github/workflows/deploy-azure.yml`
- Application authentication configuration: `packages/auth/src/auth.ts`
- Database schema: `packages/db/prisma/schema.prisma`