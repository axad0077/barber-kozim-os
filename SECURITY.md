# Security

## Security Goals

- Protect client personal data.
- Prevent unauthorized access to staff and financial workflows.
- Keep all sensitive operations server-side.
- Maintain an audit trail for important actions.
- Avoid exposing secrets in source code, logs, client bundles, or documentation.

## Authentication

Authentication must be implemented with secure server-side controls.

Requirements:

- Hash passwords with a modern algorithm such as Argon2id or bcrypt with appropriate cost.
- Never store plaintext passwords.
- Protect login endpoints with rate limiting.
- Use secure cookies for session-based auth where possible.
- Set cookies as `HttpOnly`, `Secure`, and `SameSite=Lax` or stricter in production.
- Invalidate sessions on password change or user deactivation.
- Track `lastLoginAt`.

## Authorization

Authorization must be enforced on the server for every protected action.

Roles:

- `OWNER`
- `ADMIN`
- `BARBER`

Rules:

- UI hiding is not authorization.
- Server actions and route handlers must check the authenticated user and role.
- Barber users should only access their own operational schedule unless explicitly allowed.
- Owner-only areas should include shop settings, user management, sensitive finance views, and audit logs.

## Data Protection

Sensitive data includes:

- client names
- phone numbers
- Telegram chat IDs
- visit history
- service history
- payment records
- staff accounts
- audit logs

Requirements:

- Use PostgreSQL as the production source of truth.
- Use parameterized ORM queries through Prisma.
- Validate all user input before writing to the database.
- Avoid storing secrets in database fields unless encrypted.
- Do not place secrets in `NEXT_PUBLIC_*` variables.
- Avoid logging request bodies that contain personal or payment data.

## Environment Variables

Use `.env.local` for local secrets and platform environment settings for production.

The committed `.env.example` must contain placeholder values only.

Required secret classes:

- database URL
- authentication secret
- password hashing configuration, if needed
- future Telegram bot token
- future webhook secret

## Telegram Integration Safety

Telegram integration is intentionally out of scope for the foundation step.

When implemented later:

- Store bot token only in server-side environment variables.
- Verify webhook origin or use a secret webhook path/token.
- Do not send sensitive financial details through Telegram by default.
- Respect client notification preferences and language.
- Record notification attempts in the `Notification` table.

## Audit Logging

Audit logs should be written for:

- login success and failure where appropriate
- logout
- user creation and deactivation
- role changes
- appointment status changes
- payment creation, update, refund, or void
- loyalty adjustments
- shop settings changes
- notification failures

Audit log entries should include:

- actor user ID when available
- action
- entity type
- entity ID
- metadata
- IP address
- user agent
- timestamp

## Operational Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Weak authentication | Unauthorized access to client and financial data | Use secure password hashing, rate limiting, secure cookies, and server-side role checks. |
| Missing authorization checks | Staff can access owner-only data | Centralize permission checks and test protected routes. |
| Calendar double-booking | Operational confusion and lost revenue | Enforce database-level and service-level scheduling checks. |
| Timezone mistakes | Incorrect appointment times | Store UTC timestamps and render in shop timezone. |
| Secret leakage | Bot, auth, or database compromise | Keep secrets out of Git and client bundles. |
| Poor backup strategy | Data loss | Use managed PostgreSQL backups and document restore procedures. |
| Offline write conflicts | Duplicate or incorrect bookings | Keep offline writes out of MVP unless conflict resolution exists. |
| Telegram delivery failure | Missed reminders | Queue notifications and track status. |
| Lack of auditability | Difficult incident response | Log sensitive business and security events. |

## Minimum Production Checklist

Before production launch:

- Environment variables configured outside Git.
- PostgreSQL database with backups enabled.
- Prisma migrations applied.
- Authentication tested.
- Authorization tested per role.
- Rate limiting enabled for auth and public booking endpoints.
- Audit logging enabled.
- Input validation enabled.
- Error monitoring configured.
- Deployment preview reviewed on mobile.
- No secrets present in repository.
