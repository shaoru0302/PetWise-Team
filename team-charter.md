# Team Charter

## 1 · Team & Project

**Team name:** PetWise

**Project (adopted pitch):** A pet-adoption readiness platform that helps potential adopters make responsible, compatibility-based adoption decisions. 

**Section:** Fri 6:30	 **TA:** Lidia De La Cruz

**Members:**

| Name | GitHub | Email |
| ----- | ----- | ----- |
| Lydia Zheng   | lydiZa  | lydiazheng001@gmail.com |
| Momoka Yonashiro  | momoka-0  | momokayonashiro@gmail.com |
| Sai Kaung San  | SaiChen22  | saikaungsanchen@gmail.com |
| Shaoru Wu-Zhu  | shaoru0302  | shaoruwuzhu@gmail.com |
| Edwin  | edwina429  | edwin.alonso.personal@gmail.com |
| Kevin Harriott | markyriott  | kevinmharriott@gmail.com |

### Roles & responsibilities

Rotating roles weekly. This week’s role will be posted in the slack team channel.

The **stand-up lead** runs our weekly stand-up (Tuesday) and posts the notes. 

The **review captain** is the first responder on every PR opened that week; other teammates can still review, but the captain makes sure no PR is left waiting. 

The **integration/demo owner** checks that the app on main remains working and helps run the team's status share when needed. Rotation is posted in the team channel's pinned message; any role swap should be communicated in the channel. 

**Week 3 kickoff responsibilities:** Shaoru created the ERD/entity sketch, Sai Kaung implemented the Prisma schema and migration that were merged into main, and Momoka helped with the initial Prisma/migration setup.

**Standing ownership:** Team members may take primary ownership of project areas such as the database/schema, readiness quiz, cost estimator, adoption matching/external API, favorites, and shared UI/integration. The primary owner is the first person to ask about that area, but anyone can contribute or make changes after coordinating with the owner. 

**Everyone, every week:** Work on at least one task or PR, review at least one teammate’s PR, respond to review requests or team questions within the agreed response window, and attend the team check-in or post an async update if unavailable. 

## 2 · The Product

**The problem:** 

Many potential pet adopters are unsure whether they are realistically ready for the long-term financial, time, and lifestyle commitment of owning a pet. PetWise helps users evaluate their readiness and identify adoptable pets that better fit their lifestyle. 

**Who it's for:**

People who are considering adopting a pet and want help understanding their readiness, expected long-term commitment, and suitable adoption options. 

**Three core features (the MVP):**

1. **Lifestyle Compatibility Quiz**: Users answer a short set of questions about their schedule, budget, living space, and activity level to generate a readiness and compatibility result.   
2. **10-Year Cost & Commitment Estimator:** Users receive a simple estimate of the long-term financial cost and weekly time commitment associated with different pet types or breeds.   
3. **Adoption Matcher:** Users can view adoptable pets from an external API based on basic compatibility criteria and save pets they are interested in to favorites. 

**What ships by Week 13 (demo day):** A working PetWise web app where a user can complete a lifestyle quiz, view a readiness and cost summary, browse matched adoptable pets, and save selected pets to a favorites list. 

**Out of scope / v2 ideas (Week-9 pitch fodder):** Advanced AI-based matching, detailed personalized AI explanations, quiz and cost-estimate history, advanced breed comparison, notifications, and more complex recommendation filters. 

## 3 · Working Agreement

**Where we talk:** *\#PetWise-Team-Internal* in the course Slack group chat and GitHub PR/issue comments for code-related discussion. 

**Response window:** Within 24 \- 48 hours when possible, with urgent blockers communicated sooner. 

**When we meet (outside class):Tuesday or Friday;** most project discussion will happen asynchronously in the team group chat. 

**Availability notes:** Shaoru is usually available after 2pm on weekdays and some weekends. Lydia is available after 5pm and before 8pm on Tuesdays and Thursdays, unavailable other days of the week. Momoka is usually free on Mondays, Wednesdays, and some weekends, Edwin is available afternoons on Monday, Thursdays, and after 12 on Friday, Kevin is available after noon on Mondays, Tuesdays and Wednesdays and before 6 pm on Fridays, Sai Kaung (internship schedule pending; currently free Mondays and Thursdays after 6pm, will update once finalized and weekends). Blockers or delays should be communicated early in the group chat. 

**How we decide when we disagree:** Try to reach agreement as a team; if we are still stuck, choose the simpler MVP option first and revisit the more complex version later. 

**Definition of done:** Code is pushed to a feature branch, reviewed by at least one teammate, CI passes, required comments are resolved, the feature runs correctly at the preview URL, and the PR is merged into main without breaking the app. 

### Rituals

| Ritual | When | Shape |
| ----- | ----- | ----- |
| Stand-up | Tuesday, 7:00 pm | 15 \- 20 mins; Each member shares what is merged, in review, in progress, or blocked; every blocker gets an owner  |
| Team review (in class) | Every session, \~15 mins | One PR on screen; pull it, run it, read it, ask for feedback |
| Async check-in | Friday 5:00 pm, In the channel | One short update each: what is in progress, what is blocked, and whether anything is slipping |
| Retro | midterm \+ before demo day | Keep / stop / start; update the charter if needed  |
| Planning | 15 mins after Friday class  | Decide the next set of tasks/PRs and assign each one to a team member  |

**How we track work:** GitHub Issues and Pull Requests; each task should have a clear owner, and the issue is closed when the related PR is merged. 

## 4 · Code & Review Norms

*Complete this section together in Week 3, at code kickoff.*

**Branch & PR flow:** 

Feature branch → PR to main → 1 teammate approval → resolve comments → merge 

**What blocks approval:** Failing CI, broken code, unresolved comments, breaking existing functionality, or changes the author cannot explain

**Migration PRs:** Reviewers should inspect the generated SQL and confirm that the tables, fields, relationships, and constraints match the Prisma schema before approving.   

**Review response time:** 

Within 24 \- 48 hours when possible; urgent blockers go in the team chat 

**Comment conventions:** 

nit: small suggestion / q: question / blocker: must fix before merge

## 5 · AI Working Norms

**Course policy (not optional):** no AI-generated code gets merged unread. The PR author owns every line they open, wherever it came from. AI explanations get verified by running the code.

**How we use AI as a team:** We may use AI for brainstorming, explaining unfamiliar code, debugging, generating draft code, reviewing diffs, and suggesting tests. Any AI-generated code must be read, understood, and tested by the PR author before it is submitted. 

**What we never delegate to AI:** Final technical decisions, code review responsibility, understanding the code we merge, or verifying that a feature actually works. 

## 6 · When Things Go Wrong

**Stuck protocol (course default):** 15 minutes stuck → post in the team thread → still stuck at stand-up → TA → office hours.

**If someone can't deliver on time:** 

Tell the team as early as possible in the group chat, explain what is blocked or incomplete, and either adjust the scope, move the task to another teammate, or split the remaining work. 

**If we have a conflict:** 

Discuss it directly as a team first. If we cannot resolve it, raise it during stand-up, then ask the TA to mediate, and involve the instructor if needed. 

## 7 · Commitment

We wrote this together, we mean it, and we'll revisit it at midterm and update what isn't working.

| Signed | Date |
| ----- | ----- |
| Lydia Zheng  | 9/23/26 |
| Shaoru Wu-Zhu | 9/24/26 |
| Momoka Yonashiro | 9/24/26 |
| Sai Kaung San | 9/25/26 |
| Kevin Harriott | 9/25/26 |
| Ediwn Alonso | 9/25/26 |

