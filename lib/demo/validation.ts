import { strict as assert } from "node:assert";
import { appointments } from "@/lib/mock-data/appointments";
import { clients } from "@/lib/mock-data/clients";
import {
  canTransition,
  completeVisitForClient,
  hasScheduleConflict,
  makeAppointmentDateTime,
} from "@/lib/demo/logic";

function runValidation() {
  assert.equal(canTransition("PENDING", "CONFIRMED"), true);
  assert.equal(canTransition("PENDING", "COMPLETED"), false);
  assert.equal(canTransition("CANCELLED", "CONFIRMED"), false);

  const conflictingStart = makeAppointmentDateTime("2026-07-10", "09:45");
  assert.equal(
    hasScheduleConflict(appointments, {
      barberId: "barber-kozim",
      startAt: conflictingStart,
      endAt: makeAppointmentDateTime("2026-07-10", "10:05"),
    }),
    true,
  );

  const openStart = makeAppointmentDateTime("2026-07-10", "16:20");
  assert.equal(
    hasScheduleConflict(appointments, {
      barberId: "barber-kozim",
      startAt: openStart,
      endAt: makeAppointmentDateTime("2026-07-10", "16:50"),
    }),
    false,
  );

  const client = clients[0];
  const appointment = appointments[0];
  const updatedClient = completeVisitForClient(client, appointment);
  assert.equal(updatedClient.totalVisits, client.totalVisits + 1);
  assert.equal(updatedClient.totalSpending.amount, client.totalSpending.amount + appointment.price.amount);
  assert.equal(updatedClient.loyaltyPoints > client.loyaltyPoints, true);

  return "Demo validation passed";
}

console.log(runValidation());
