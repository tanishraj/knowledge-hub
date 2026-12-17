"use server";

import { updateTag } from "next/cache";

export async function InvalidateTimer() {
  updateTag("timer");
}
