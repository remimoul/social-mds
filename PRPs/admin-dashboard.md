# Admin Dashboard Excellence PRP

## Goal
Build a comprehensive administration dashboard for "Alain" to moderate content, manage user access, monitor platform activity, and configure safety filters for MyDigitalScoop.

## Why
As the platform grows, manual moderation and configuration are essential to maintain a safe environment (MDS values) and ensure only authorized members (official mailing list) can access the network.

## What
A multi-tabbed administration portal including:
- **Moderation Hub:** Review posts flagged by AI or users. Actions: Approve, Delete, Ban User.
- **Access Control:** CRUD for the authorized emails mailing list.
- **Safety Filters:** Management of the banned words dictionary.
- **Analytics Dashboard:** Visual indicators of platform health (Total posts, flagged content ratio, active users).
- **User Management:** List of members, role assignment (Simple, VIP, Admin), and status management.

## Technical Context

### Files to Reference (read-only)
- `ai_docs/architecture.md`: System overview and roles.
- `ai_docs/database.md`: Initial database schema requirements.
- `ai_docs/components.md`: Planned UI components.
- `back/src/main/java/com/mds/social/SocialMdsApplication.java`: Backend entry point.

### Files to Implement/Modify

#### Backend (Java Spring Boot)
- `com.mds.social.model.User`: Entity for members.
- `com.mds.social.model.Post`: Entity for scoops.
- `com.mds.social.model.MailingList`: Entity for authorized emails.
- `com.mds.social.model.BannedWord`: Entity for filters.
- `com.mds.social.controller.AdminController`: Main REST API for admin features.
- `com.mds.social.service.ModerationService`: Logic for flagging and actions.

#### Frontend (Next.js)
- `src/app/admin/layout.tsx`: Sidebar navigation for the dashboard.
- `src/app/admin/page.tsx`: Analytics overview.
- `src/app/admin/moderation/page.tsx`: The moderation queue.
- `src/app/admin/users/page.tsx`: User management interface.
- `src/app/admin/settings/page.tsx`: Mailing list and Banned words management.
- `src/components/admin/*`: Reusable UI components (StatCard, Table, Modals).

### Existing Patterns to Follow
- **Backend:** Spring Data JPA for repositories, Lombok for boilerplate.
- **Frontend:** Lucide-React for icons, Tailwind CSS for layout, Shadcn/UI (Radix) patterns for components.
- **Naming:** `PascalCase` for React components, `camelCase` for variables and functions.

## Implementation Details

### API Endpoints
- `GET /api/admin/stats`: Returns dashboard counts and activity data.
- `GET /api/admin/moderation/pending`: Lists posts flagged for review.
- `POST /api/admin/moderation/action`: `{ postId, action: 'APPROVE' | 'REJECT', banUser: boolean }`.
- `GET /api/admin/mailing-list`: CRUD for authorized emails.
- `GET /api/admin/banned-words`: CRUD for prohibited terms.

### Database Changes
- Implement the schema defined in `ai_docs/database.md`.
- Ensure `posts` has a `status` field index.
- Create `moderation_flags` table with foreign key to `posts`.

### Components
- **StatCard:** Visual display for numeric data with trend indicators.
- **ModerationQueue:** A list/grid of posts with highlighted "suspicious" words.
- **SearchableTable:** For managing large lists of users or emails.

## Validation Criteria

### Functional Requirements
- [ ] Admin can approve/reject a flagged post, updating its visibility instantly.
- [ ] Adding an email to the mailing list allows that user to sign in immediately.
- [ ] Removing a word from the banned list stops it from flagging new posts.
- [ ] Charts on the overview page correctly reflect database totals.

### Technical Requirements
- [ ] All API endpoints are secured and only accessible to users with `ROLE_ADMIN`.
- [ ] Frontend uses `loading.tsx` states for all admin pages.
- [ ] Responsive design: Dashboard is usable on tablet and desktop.
- [ ] Java code follows standard package structure (Controller/Service/Repository/Model).

### Testing Steps
1. Log in as a user with `ADMIN` role.
2. Navigate to `/admin`. Verify analytics data loads.
3. Add a word to "Banned Words".
4. Create a post containing that word as a normal user.
5. Go back to Admin -> Moderation. Verify the post appears in the queue.
6. Approve the post and verify it becomes visible on the public feed.
