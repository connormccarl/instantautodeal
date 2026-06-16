"use client";

import Image from "next/image";
import { FormEvent, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { smsLink } from "../lib/utils";
import { isMobile } from 'react-device-detect';

type Lead = {
  name: string;
  phone: string;
  email: string;
  timing: string;
  vehicle: string;
};

const smsNumber = process.env.NEXT_PUBLIC_SMS_NUMBER ?? "+13052441691";

const smsMessage = [
  "Hi Connor,",
  "I'd like a new car!",
  "Thanks,",
  "[Person]"
];

export default function AutoDealMiami() {
  const [mobile, setMobile] = useState<Boolean>(false);

  const [lead, setLead] = useState<Lead>({
    name: "",
    phone: "",
    email: "",
    timing: "This week",
    vehicle: "",
  });

  /*
  const leadMessage = useMemo(() => {
    const parts = [
      defaultMessage,
      lead.name && `Name: ${lead.name}`,
      lead.phone && `Phone: ${lead.phone}`,
      lead.email && `Email: ${lead.email}`,
      lead.timing && `Timing: ${lead.timing}`,
      lead.vehicle && `Vehicle: ${lead.vehicle}`,
    ].filter(Boolean);

    return parts.join("\n");
  }, [lead]);
  */

  useEffect(() => {
    // check if mobile and do text message
    if(isMobile) {
      setMobile(true);
      window.location.href = smsLink(smsNumber, smsMessage.join("\n\n"));
    }
  }, []);
  
  /*useEffect(() => {
    if (!isMobilePhone()) {
      return;
    }

    window.location.href = smsHref(defaultMessage);
  }, [isMobile]);*/

  function updateLead(field: keyof Lead, value: string) {
    setLead((current) => ({ ...current, [field]: value }));
  }

  return (
    <div className="text-center mt-5">
      {mobile ? "This is mobile" : "This is desktop"}
    </div>
    /*
    <main className="min-h-screen bg-[#f7f5f0] text-[#181818]">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-5 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between gap-4">
          <Image
            src="/autodeal_miami_logo.png"
            alt="AutoDeal Miami"
            width={220}
            height={80}
            className="h-12 w-auto object-contain"
            priority
          />
          <a
            href="#appointment"
            className="rounded-full border border-[#181818]/20 px-4 py-2 text-sm font-semibold hover:border-[#181818]"
          >
            Schedule
          </a>
        </header>

        <div className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1.08fr_0.92fr] lg:py-16">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#b22920]">
              Miami car concierge
            </p>
            <h1 className="max-w-3xl text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">
              Get the right car without turning your week into a dealership tour.
            </h1>
            <p className="mt-7 max-w-2xl text-xl leading-8 text-[#3f3b35]">
              Tell us what you want, what you want to spend, and when you can come in.
              We narrow the lot, line up strong options, and help you see the cars worth
              your time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
              <span className="rounded-full bg-white px-4 py-2 shadow-sm">No pressure</span>
              <span className="rounded-full bg-white px-4 py-2 shadow-sm">Lot-ready picks</span>
              <span className="rounded-full bg-white px-4 py-2 shadow-sm">Appointment first</span>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg bg-white shadow-2xl shadow-black/10">
            <Image
              src="/202604-b0ffac33380b452c87dc9dbbf9c66180.jpg"
              alt="Featured car available through AutoDeal Miami"
              width={900}
              height={900}
              className="h-72 w-full object-cover sm:h-96 lg:h-[34rem]"
              priority
            />
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <h2 className="text-4xl font-black leading-tight">
            The usual way to shop wastes hours before you even know what is real.
          </h2>
          <div className="space-y-6 text-lg leading-8 text-[#3f3b35]">
            <p>
              Listings look good until the car is gone, the numbers move, or the test
              drive turns into a guessing game. A concierge flips the process: first we
              understand the job the car has to do, then we help you focus on cars that
              match your budget, lifestyle, and appointment window.
            </p>
            <p>
              You arrive with context. We arrive prepared. The goal is simple: fewer
              surprises, better options, and a cleaner path to driving home in something
              you actually want.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          {[
            ["Tell us the target", "Body style, payment range, must-haves, trade-in, credit timing, and how soon you want to buy."],
            ["We narrow the lot", "We filter noise before your visit and point you toward cars that deserve a real look."],
            ["You see cars on purpose", "Your appointment is built around fit, not wandering rows hoping the right car appears."],
          ].map(([title, copy]) => (
            <article key={title} className="rounded-lg bg-white p-6 shadow-sm">
              <h3 className="text-xl font-black">{title}</h3>
              <p className="mt-3 leading-7 text-[#514c45]">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="appointment" className="bg-[#181818] px-5 py-16 text-white sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffcf4a]">
              Book the visit
            </p>
            <h2 className="mt-4 text-4xl font-black leading-tight">
              Start with a quick appointment request.
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/75">
              On a mobile phone, this page opens a pre-filled text message so you can
              reach us immediately. On desktop, send the same details from the form.
            </p>
          </div>

          {isMobile ? (
            <div className="rounded-lg bg-white p-6 text-[#181818]">
              <h3 className="text-2xl font-black">Text message ready</h3>
              <p className="mt-3 leading-7 text-[#514c45]">
                If your SMS app did not open, tap below to send the pre-filled message.
              </p>
              <a
                href={smsHref(defaultMessage)}
                className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-[#b22920] px-5 py-4 font-bold text-white hover:bg-[#8f201a]"
              >
                Text AutoDeal Miami
              </a>
            </div>
          ) : (
            <form onSubmit={submitLead} className="grid gap-4 rounded-lg bg-white p-6 text-[#181818]">
              <label className="grid gap-2 text-sm font-bold">
                Name
                <input
                  required
                  value={lead.name}
                  onChange={(event) => updateLead("name", event.target.value)}
                  className="rounded-md border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#b22920]"
                  autoComplete="name"
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold">
                  Phone
                  <input
                    required
                    value={lead.phone}
                    onChange={(event) => updateLead("phone", event.target.value)}
                    className="rounded-md border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#b22920]"
                    autoComplete="tel"
                    inputMode="tel"
                  />
                </label>
                <label className="grid gap-2 text-sm font-bold">
                  Email
                  <input
                    required
                    type="email"
                    value={lead.email}
                    onChange={(event) => updateLead("email", event.target.value)}
                    className="rounded-md border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#b22920]"
                    autoComplete="email"
                  />
                </label>
              </div>
              <label className="grid gap-2 text-sm font-bold">
                When do you want to see cars?
                <select
                  value={lead.timing}
                  onChange={(event) => updateLead("timing", event.target.value)}
                  className="rounded-md border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#b22920]"
                >
                  <option>This week</option>
                  <option>This weekend</option>
                  <option>Next week</option>
                  <option>Still researching</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm font-bold">
                What are you looking for?
                <textarea
                  required
                  value={lead.vehicle}
                  onChange={(event) => updateLead("vehicle", event.target.value)}
                  className="min-h-28 rounded-md border border-black/15 px-4 py-3 font-normal outline-none focus:border-[#b22920]"
                  placeholder="SUV under $450/mo, fuel efficient sedan, family car with low miles..."
                />
              </label>
              <button
                type="submit"
                className="rounded-md bg-[#b22920] px-5 py-4 font-bold text-white hover:bg-[#8f201a]"
              >
                Send appointment request
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
    */
  );
}
