# UX Audit: Phase 2 Premium MVP UI

Date: 2026-07-10
Branch: `feat/premium-mvp-ui`

## Scope Audited

Audited source under:

- `app/`
- `components/`
- `lib/mock-data/`
- `lib/repositories/`
- `lib/i18n/`
- `messages/`
- `types/`
- `app/globals.css`

## Route Audit

| Route | Current purpose | Current behavior | Issues |
| --- | --- | --- | --- |
| `/` | Entry route | Redirects to `/dashboard` | Does not preserve selected `lang` query. |
| `/login` | Login screen | Renders phone/password form | Submit button is fake. No feedback, no demo login result. |
| `/dashboard` | Owner overview | Shows metrics, next client, quiet clients, quick actions | Quick actions are dead buttons. Dashboard does not answer all operational questions quickly enough. No current time. No timeline. No live state updates. |
| `/appointments` | Schedule | Shows global action buttons, appointment cards, modal, weekly calendar | Seven unrelated top buttons are dead. Appointment card actions are dead. Modal save closes without creating an appointment. No valid status lifecycle. |
| `/clients` | Client list | Client cards navigate to profiles | Search input does nothing. Add client button is dead. No filtering. |
| `/clients/[id]` | Client profile | Shows profile, metrics, future appointment, history | No back navigation. No working repeat booking or contact actions. Photo placeholders are static. |
| `/services` | Services list | Shows service cards | Quick edit buttons are dead. Cannot add/edit/activate/deactivate service. |
| `/barbers` | Barber list | Shows barber cards | Cards do not open details. Active status cannot be changed. Today schedule is static. |
| `/analytics` | Analytics | Shows revenue and metric cards | Charts are static and do not update from demo actions. |
| `/settings` | Settings | Shows static settings panels | No fields are editable. Save behavior missing. |
| `/api/health` | Health check | Returns JSON | Works and should be preserved. |

## Visible Buttons And Controls

### Working

- Sidebar navigation links work.
- Mobile bottom navigation links work.
- Client cards link to client profile pages.
- Language switcher changes the `lang` query on the current path.
- Appointment modal open/close buttons work visually.

### Missing Or Fake

- `/login`: `Kirish` button has no authentication or demo feedback.
- `/dashboard`: `Yozuv qo'shish`, `Mijoz qo'shish`, `Keldi deb belgilash`, `Tashrifni yakunlash`, `Vaqtni o'zgartirish`, `Yozuvni bekor qilish` render as buttons without handlers.
- `/appointments`: top action buttons `Tasdiqlash`, `Keldi deb belgilash`, `Boshlash`, `Tashrifni yakunlash`, `Vaqtni o'zgartirish`, `Yozuvni bekor qilish`, `Kelmadi` render without handlers and are not attached to a selected appointment.
- `AppointmentCard`: `Keldi deb belgilash` and `Vaqtni o'zgartirish` render without handlers.
- `AppointmentModal`: form fields are not controlled; `Saqlash` only closes the modal and does not create an appointment.
- `/clients`: search field does not filter; `Mijoz qo'shish` button has no handler.
- `ServiceCard`: `Tez tahrir` button has no handler.
- `/barbers`: no clickable detail or status controls.
- `/settings`: static fields appear like settings but cannot be edited or saved.

## Forms

| Form | Current behavior | Problems |
| --- | --- | --- |
| Login form | Static inputs | Submit does nothing; no validation or feedback. |
| Appointment modal | Static selects/inputs | Save does not create data; no inline client creation; no conflict prevention. |
| Client search | Static input | No filtering by name, phone, loyalty, or return status. |
| Settings panels | Static fields | No editable form state or save confirmation. |

## Navigation Elements

- Desktop sidebar exists and active state works via route path.
- Mobile bottom navigation exists for dashboard, appointments, clients, analytics, settings.
- Language query is preserved by sidebar/mobile links and client cards through `withLocale`.
- Root redirect does not preserve language.
- No explicit back button on detail pages.

## Visual Inconsistencies

- Current UI still resembles a generic admin template: many equal cards, repeated borders, and no strong custom hierarchy.
- Dashboard does not visually prioritize “next client” and “what to do now” enough.
- Brass/gold accent is used, but many controls have equal weight.
- Several large cards carry static or decorative content rather than actionable operations.
- Operational pages use similar card grids, making screens feel interchangeable.

## Mobile Usability Problems

- Previous mobile overflow was fixed in Phase 2, but appointment top actions still wrap into a dense button cluster.
- Weekly calendar is horizontally scrollable and not ideal as the primary mobile appointment view.
- Appointment actions are not attached to individual appointments on mobile.
- Mobile needs a sticky primary action for `Yangi yozuv`.

## Unnecessary Text And Clutter

- Settings includes implementation-facing copy about database status as visible UI.
- Sidebar footer mentions production database status, which is not useful for the owner.
- Appointment page has three static flow explainer cards instead of actual flows.
- Dashboard repeats quick actions without context.

## Accessibility Problems

- Several buttons lack disabled/loading/focus-visible states.
- Modal lacks focus trapping.
- Form controls do not always have helpful accessible descriptions.
- Buttons that do nothing are misleading for keyboard and screen-reader users.
- Status colors need text labels, which exist, but status actions are not lifecycle-aware.

## Language Inconsistencies

- Primary UI is mostly Uzbek Latin.
- Some labels are internal or unnatural for an owner, such as database notices.
- Some short navigation marks (`BH`, `YZ`, `MJ`) are abbreviations that may not be obvious.
- `Telegram` appears in settings even though Telegram is not implemented.

## Broken Links Or Routes

- No broken route files found.
- `/clients/[id]` returns `notFound()` for unknown client IDs as expected.
- Pull request deployment route coverage was not part of this source audit.

## Empty, Loading, And Error States

- Components exist for `EmptyState`, `LoadingState`, and `ErrorState`.
- They are not consistently used in route screens.
- Empty states are generic and not tied to owner actions.

## Misleading Controls

- Any button that looks active but has no `onClick`, `href`, form submit, or state mutation is misleading.
- Static settings rows look like configuration controls but are not editable.
- Analytics appears precise but does not update after demo actions.

## Redesign Requirements Derived From Audit

1. Add in-memory demo state with explicit documentation and no persistence claim.
2. Make all visible buttons either perform a demo action or appear disabled as `Tez orada`.
3. Move appointment actions onto appointment cards and show only valid lifecycle transitions.
4. Replace top appointment action cluster with a primary appointment creation action.
5. Redesign dashboard around next client, today count, free slots, expected revenue, unconfirmed appointments, and recommended next action.
6. Add toast feedback for every mutation.
7. Add confirmation/reschedule modals for destructive or schedule-changing actions.
8. Make client creation, search/filtering, services, barbers, and settings interactive in demo state.
9. Keep all owner-facing strings in dictionaries and remove engineering-facing copy.
10. Verify mobile layouts at requested breakpoints and remove horizontal overflow.
