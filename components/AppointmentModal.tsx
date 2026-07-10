"use client";

import { useRef, useState } from "react";
import type { Barber, Client, Service } from "@/types/domain";

type AppointmentModalProps = {
  labels: {
    open: string;
    title: string;
    clientSearch: string;
    serviceSelection: string;
    barberSelection: string;
    dateTime: string;
    price: string;
    notes: string;
    save: string;
    cancel: string;
  };
  clients: Client[];
  services: Service[];
  barbers: Barber[];
  locale: "uz" | "ru";
};

export function AppointmentModal({ labels, clients, services, barbers, locale }: AppointmentModalProps) {
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  function openModal() {
    setOpen(true);
    window.setTimeout(() => closeButtonRef.current?.focus(), 0);
  }

  function closeModal() {
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="min-h-12 rounded-md bg-[#c49a45] px-5 text-sm font-bold text-[#171513] shadow-sm transition hover:bg-[#d4aa55]"
      >
        {labels.open}
      </button>
      {open ? (
        <div
          className="fixed inset-0 z-50 grid place-items-end bg-black/45 p-0 sm:place-items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="appointment-modal-title"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              closeModal();
            }
          }}
        >
          <div className="max-h-[92vh] w-full overflow-auto rounded-t-lg bg-[#fffdf8] p-5 shadow-2xl sm:max-w-2xl sm:rounded-lg">
            <div className="flex items-start justify-between gap-4">
              <h2 id="appointment-modal-title" className="text-2xl font-bold text-[#1d1c19]">
                {labels.title}
              </h2>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                className="min-h-10 rounded-md border border-[#ded6c8] px-3 text-sm font-semibold"
              >
                {labels.cancel}
              </button>
            </div>
            <form className="mt-6 grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-[#5d5548]">
                {labels.clientSearch}
                <select className="min-h-12 rounded-md border-[#d8cfbf] bg-white text-[#1d1c19]">
                  {clients.map((client) => (
                    <option key={client.id}>{client.fullName}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[#5d5548]">
                {labels.serviceSelection}
                <select className="min-h-12 rounded-md border-[#d8cfbf] bg-white text-[#1d1c19]">
                  {services.map((service) => (
                    <option key={service.id}>{locale === "uz" ? service.nameUz : service.nameRu}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[#5d5548]">
                {labels.barberSelection}
                <select className="min-h-12 rounded-md border-[#d8cfbf] bg-white text-[#1d1c19]">
                  {barbers.map((barber) => (
                    <option key={barber.id}>{barber.name}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[#5d5548]">
                {labels.dateTime}
                <input
                  type="datetime-local"
                  className="min-h-12 rounded-md border-[#d8cfbf] bg-white text-[#1d1c19]"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[#5d5548]">
                {labels.price}
                <input
                  type="number"
                  min="0"
                  className="min-h-12 rounded-md border-[#d8cfbf] bg-white text-[#1d1c19]"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[#5d5548] sm:col-span-2">
                {labels.notes}
                <textarea
                  rows={4}
                  className="rounded-md border-[#d8cfbf] bg-white text-[#1d1c19]"
                />
              </label>
              <div className="flex flex-wrap justify-end gap-3 sm:col-span-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="min-h-12 rounded-md border border-[#ded6c8] px-5 text-sm font-bold"
                >
                  {labels.cancel}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="min-h-12 rounded-md bg-[#171513] px-5 text-sm font-bold text-[#f7f4ed]"
                >
                  {labels.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
