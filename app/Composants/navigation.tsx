"use server";
import { redirect } from "next/navigation";

export async function Navigate(elem: string) {
  const id = elem;
  redirect(`/bookings/${id}`);
}
