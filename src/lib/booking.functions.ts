import { createServerFn } from "@tanstack/react-start";

import { bookingSchema } from "./booking";

// Public form: visitors are anonymous, so the row is written with the admin client and the
// table has no anon policies (nobody can read submissions from the browser).
export const submitBooking = createServerFn({ method: "POST" })
  .inputValidator((d) => bookingSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("booking_requests")
      .insert({
        full_name: data.fullName,
        phone: data.phone,
        service: data.service,
        preferred_date: data.preferredDate ?? null,
        message: data.message ?? null,
      })
      .select("id")
      .single();
    if (error) {
      console.error("booking insert failed", error.message);
      return { ok: false as const };
    }
    return { ok: true as const, id: row.id };
  });
