# Roadmap

## MVP Boundary

The MVP should focus on reliable daily shop operations before advanced automation.

### In Scope

- Secure staff login.
- Role-based access for `OWNER`, `ADMIN`, and `BARBER`.
- Client creation and editing.
- Service catalog in Russian and Uzbek.
- Barber profiles and basic availability.
- Staff-created appointments.
- Appointment status lifecycle:
  - `PENDING`
  - `CONFIRMED`
  - `ARRIVED`
  - `IN_PROGRESS`
  - `COMPLETED`
  - `CANCELLED`
  - `NO_SHOW`
- Daily and weekly appointment views.
- Visit completion records.
- Payment recording for completed visits.
- Basic loyalty point ledger.
- Basic financial summary:
  - daily revenue
  - revenue by barber
  - revenue by service
- Shop settings:
  - shop name
  - timezone
  - currency
  - default language
  - working hours
- Audit logs for sensitive actions.
- Mobile-first dashboard.
- Russian and Uzbek interface foundations.
- PWA manifest and basic app-shell readiness.

### Out Of Scope For MVP

- Telegram bot creation.
- External Telegram Bot API connection.
- Online public booking flow.
- SMS provider integration.
- Payment processor integration.
- Multi-branch support.
- Payroll.
- Inventory.
- Advanced BI dashboards.
- Offline write synchronization.
- Customer self-service account system.

## Implementation Phases

### Phase 0: Foundation

Status: documented in this repository.

- Audit repository.
- Define target architecture.
- Define database entities.
- Define appointment lifecycle.
- Define roles and MVP boundary.
- Identify risks.

### Phase 1: Application Scaffold

Status: scaffolded.

- Initialize Next.js with TypeScript and App Router.
- Add Tailwind CSS.
- Add linting and formatting.
- Add Prisma and PostgreSQL configuration.
- Add `.env.example`.
- Add health-check route.
- Add basic layout and locale-aware routing decision.
- Add CI-friendly validation commands.

### Phase 2: Data Layer

- Create Prisma schema for core entities.
- Add migrations.
- Add seed data for owner, roles, sample services, and shop settings.
- Add database client singleton.
- Add typed repository/service helpers where useful.

### Phase 3: Authentication And Authorization

- Implement secure login.
- Store password hashes with a modern password hashing algorithm.
- Add session protection.
- Add role checks.
- Add middleware for protected routes.
- Add audit logging for auth events.

### Phase 4: Core Operations

- Build client management.
- Build service catalog.
- Build barber management.
- Build appointment CRUD.
- Enforce appointment lifecycle transitions.
- Build daily/weekly schedule views.

### Phase 5: Visits, Payments, Loyalty

- Convert completed appointments into visit records.
- Record payment details.
- Maintain loyalty ledger.
- Show client visit history and service history.
- Add basic finance summaries.

### Phase 6: PWA And Reliability

- Add manifest and icons.
- Add app-shell caching.
- Add mobile layout QA.
- Add graceful network error handling.
- Add observability hooks.

### Phase 7: Telegram And Online Booking

- Add Telegram notification service abstraction.
- Add Telegram Bot API integration.
- Add notification templates in Russian and Uzbek.
- Add public online booking.
- Add anti-spam and rate-limiting controls.

## Exact Next Engineering Task

Implement authentication and authorization foundation:

1. Choose and configure the server-side auth mechanism.
2. Add password hashing.
3. Add session handling with secure cookies.
4. Implement role checks for `OWNER`, `ADMIN`, and `BARBER`.
5. Protect dashboard routes.
6. Add audit logging for login, logout, and failed login events.
7. Add tests for protected route access.

Do not implement the full appointment UI until authentication and server-side authorization are in place.
