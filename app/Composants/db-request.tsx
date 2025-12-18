"use server";

import { db } from "@/db";
import { Reservations } from "@/db/schema";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function New_Reservation(form: FormData) {
  await db.insert(Reservations).values({
    name: String(form.get("name")),
    phone: String(form.get("phone")),
    pers: Number(form.get("pers")),
    date: String(form.get("date")),
  });
  redirect((await headers()).get("referer") ?? "/");
}

export async function Get_Reservation() {
  return await db.select().from(Reservations);
}
