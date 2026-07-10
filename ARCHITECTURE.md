# Architecture

## Product Context

BARBER KOZIM OS is a small-business salon-management system for a barbershop in Kokand, Uzbekistan. It should start simple enough for one shop, while keeping clean boundaries for future branches, additional staff, online booking, Telegram notifications, and analytics.

## Target Technical Stack

- Runtime: Next.js with TypeScript
- Routing: Next.js App Router
- Styling: Tailwind CSS
- Database: PostgreSQL
- ORM: Prisma
- Authentication: secure server-side auth with role-based authorization
- Deployment target: Vercel-compatible
- Notifications: Telegram Bot API in a later phase
- Client behavior: responsive, mobile-first, PWA-compatible, offline-friendly for selected read and draft flows

## Proposed Production Folder Structure

```text
barber-kozim-os/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── logout/
│   ├── (dashboard)/
│   │   ├── appointments/
│   │   ├── barbers/
│   │   ├── clients/
│   │   ├── finance/
│   │   ├── loyalty/
│   │   ├── services/
│   │   └── settings/
│   ├── api/
│   │   ├── auth/
│   │   ├── appointments/
│   │   ├── clients/
│   │   ├── services/
│   │   └── webhooks/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   ├── forms/
│   ├── layout/
│   └── domain/
├── config/
│   ├── navigation.ts
│   ├── permissions.ts
│   └── site.ts
├── db/
│   ├── prisma.ts
│   └── seed.ts
├── lib/
│   ├── auth/
│   ├── i18n/
│   ├── notifications/
│   ├── validation/
│   ├── money.ts
│   └── time.ts
├── messages/
│   ├── ru.json
│   └── uz.json
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── public/
│   ├── icons/
│   ├── manifest.webmanifest
│   └── sw.js
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── types/
├── middleware.ts
├── next.config.ts
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Architectural Principles

- Keep all production data in PostgreSQL.
- Use Prisma migrations as the source of database structure.
- Keep authorization checks server-side.
- Use route groups to separate auth, dashboard, public booking, and API concerns.
- Use shared validation schemas for server actions, route handlers, and forms.
- Keep Telegram notification logic behind an internal notification service interface.
- Treat PWA/offline behavior as a controlled enhancement, not a replacement for server persistence.
- Store all timestamps in UTC and render them for the shop timezone.

## Roles

| Role | Purpose |
| --- | --- |
| `OWNER` | Full access to settings, users, finance, analytics, audit logs, and all operational data. |
| `ADMIN` | Can manage appointments, clients, services, barbers, schedules, and most day-to-day operations. Restricted from owner-only security and billing controls. |
| `BARBER` | Can view assigned schedule, manage own appointment states where allowed, view assigned client visit history, and record service completion details. |

## Appointment Lifecycle

```text
PENDING -> CONFIRMED -> ARRIVED -> IN_PROGRESS -> COMPLETED
```

Alternative terminal paths:

```text
PENDING -> CANCELLED
CONFIRMED -> CANCELLED
CONFIRMED -> NO_SHOW
ARRIVED -> CANCELLED
IN_PROGRESS -> COMPLETED
```

### Appointment Status Definitions

| Status | Meaning |
| --- | --- |
| `PENDING` | Appointment request exists but has not been accepted by the shop. |
| `CONFIRMED` | Shop has accepted the appointment. |
| `ARRIVED` | Client has arrived at the shop. |
| `IN_PROGRESS` | Barber has started the service. |
| `COMPLETED` | Visit is finished and payment/service results are recorded. |
| `CANCELLED` | Appointment was cancelled by staff or client. |
| `NO_SHOW` | Client did not arrive for a confirmed appointment. |

### Lifecycle Rules

- Only valid transitions should be accepted by server-side logic.
- Completed appointments should create or link to a `Visit`.
- Payments should be tied to completed visits.
- Cancellations should record who cancelled and why, where possible.
- Status changes should create `AuditLog` records.
- Notifications should be queued through `Notification`, not sent directly from UI components.

## Database Model Summary

The initial schema should support one shop while allowing future multi-branch expansion. A future `Branch` or `Shop` table can be added when required; for MVP, `ShopSettings` represents the active shop.

### User

System account used for staff authentication.

Recommended fields:

- `id`
- `name`
- `phone`
- `email`
- `passwordHash`
- `isActive`
- `lastLoginAt`
- `createdAt`
- `updatedAt`

Relations:

- many-to-many with `Role`
- optional one-to-one with `Barber`
- one-to-many with `AuditLog`

### Role

Authorization role assigned to users.

Recommended fields:

- `id`
- `name`: `OWNER`, `ADMIN`, or `BARBER`
- `description`
- `createdAt`
- `updatedAt`

Relations:

- many-to-many with `User`

### Barber

Operational barber profile, optionally linked to a login user.

Recommended fields:

- `id`
- `userId`
- `displayName`
- `phone`
- `bio`
- `isActive`
- `defaultWorkStart`
- `defaultWorkEnd`
- `createdAt`
- `updatedAt`

Relations:

- optional one-to-one with `User`
- one-to-many with `Appointment`
- one-to-many with `Visit`

### Client

Customer profile.

Recommended fields:

- `id`
- `fullName`
- `phone`
- `telegramChatId`
- `preferredLanguage`: `ru` or `uz`
- `notes`
- `loyaltyBalance`
- `lastVisitAt`
- `createdAt`
- `updatedAt`

Relations:

- one-to-many with `Appointment`
- one-to-many with `Visit`
- one-to-many with `Payment`
- one-to-many with `LoyaltyTransaction`
- one-to-many with `Notification`

### Service

Bookable shop service.

Recommended fields:

- `id`
- `nameRu`
- `nameUz`
- `descriptionRu`
- `descriptionUz`
- `durationMinutes`
- `basePrice`
- `isActive`
- `createdAt`
- `updatedAt`

Relations:

- one-to-many with `Appointment`
- one-to-many with `Visit`

### Appointment

Scheduled or requested booking.

Recommended fields:

- `id`
- `clientId`
- `barberId`
- `serviceId`
- `status`
- `scheduledStartAt`
- `scheduledEndAt`
- `source`: `STAFF`, `ONLINE`, `TELEGRAM`
- `notes`
- `cancelledAt`
- `cancelledByUserId`
- `cancellationReason`
- `createdAt`
- `updatedAt`

Relations:

- belongs to `Client`
- belongs to `Barber`
- belongs to `Service`
- optional one-to-one with `Visit`

### Visit

Actual completed or in-shop visit record.

Recommended fields:

- `id`
- `appointmentId`
- `clientId`
- `barberId`
- `serviceId`
- `startedAt`
- `completedAt`
- `finalPrice`
- `notes`
- `createdAt`
- `updatedAt`

Relations:

- optional one-to-one with `Appointment`
- belongs to `Client`
- belongs to `Barber`
- belongs to `Service`
- one-to-many with `Payment`
- one-to-many with `LoyaltyTransaction`

### Payment

Payment record for a visit.

Recommended fields:

- `id`
- `visitId`
- `clientId`
- `amount`
- `method`: `CASH`, `CARD`, `TRANSFER`, `OTHER`
- `status`: `PENDING`, `PAID`, `REFUNDED`, `VOID`
- `paidAt`
- `notes`
- `createdAt`
- `updatedAt`

Relations:

- belongs to `Visit`
- belongs to `Client`

### LoyaltyTransaction

Ledger entry for loyalty points.

Recommended fields:

- `id`
- `clientId`
- `visitId`
- `type`: `EARNED`, `REDEEMED`, `ADJUSTED`, `EXPIRED`
- `points`
- `reason`
- `createdByUserId`
- `createdAt`

Relations:

- belongs to `Client`
- optional belongs to `Visit`
- optional belongs to `User`

### Notification

Internal queue/history for messages, including future Telegram notifications.

Recommended fields:

- `id`
- `clientId`
- `appointmentId`
- `channel`: `TELEGRAM`, `SMS`, `IN_APP`
- `type`: `APPOINTMENT_CONFIRMATION`, `REMINDER`, `CANCELLATION`, `LOYALTY_UPDATE`, `CUSTOM`
- `status`: `QUEUED`, `SENT`, `FAILED`, `SKIPPED`
- `language`: `ru` or `uz`
- `payload`
- `errorMessage`
- `scheduledFor`
- `sentAt`
- `createdAt`
- `updatedAt`

Relations:

- optional belongs to `Client`
- optional belongs to `Appointment`

### AuditLog

Security and business event log.

Recommended fields:

- `id`
- `actorUserId`
- `action`
- `entityType`
- `entityId`
- `metadata`
- `ipAddress`
- `userAgent`
- `createdAt`

Relations:

- optional belongs to `User`

### ShopSettings

Single-shop configuration for MVP.

Recommended fields:

- `id`
- `shopName`
- `phone`
- `address`
- `timezone`
- `currency`
- `defaultLanguage`
- `bookingEnabled`
- `loyaltyEnabled`
- `telegramNotificationsEnabled`
- `workingHours`
- `createdAt`
- `updatedAt`

## Suggested Enums

```text
UserRoleName = OWNER | ADMIN | BARBER
AppointmentStatus = PENDING | CONFIRMED | ARRIVED | IN_PROGRESS | COMPLETED | CANCELLED | NO_SHOW
AppointmentSource = STAFF | ONLINE | TELEGRAM
PaymentMethod = CASH | CARD | TRANSFER | OTHER
PaymentStatus = PENDING | PAID | REFUNDED | VOID
LoyaltyTransactionType = EARNED | REDEEMED | ADJUSTED | EXPIRED
NotificationChannel = TELEGRAM | SMS | IN_APP
NotificationStatus = QUEUED | SENT | FAILED | SKIPPED
Locale = ru | uz
```

## Internationalization

Russian and Uzbek should be first-class locales from the first UI implementation.

Recommended approach:

- Store service display text in both Russian and Uzbek for MVP.
- Store user/client language preferences.
- Keep UI strings in locale files under `messages/`.
- Avoid hard-coded interface strings in components.

## Offline-Friendly Behavior

Offline support should be limited and explicit in MVP:

- Cache static assets and app shell through PWA configuration.
- Allow read-only access to recently loaded daily schedule where safe.
- Allow draft creation only if conflict resolution is implemented.
- Never treat offline browser storage as the source of truth.

## Future Multi-Branch Direction

The MVP can operate as a single shop. To scale later, add:

- `Branch`
- branch-scoped `Barber`
- branch-scoped `Service`
- branch-scoped `ShopSettings`
- branch-aware analytics and permissions
