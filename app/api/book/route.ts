// app/api/book/route.ts
import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabaseServer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    /* expected body:
      {
        trek_id,
        trek_date_id,
        name,
        email,
        phone,
        city,
        participants,
        emergency_name,
        emergency_phone,
        notes
      }
    */

    // 1) basic validation (enhance as needed)
    if (!body.trek_id || !body.name || !body.email || !body.phone) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // 2) Insert booking (server side)
    const { data: booking, error: insertError } = await supabaseServer
      .from("bookings")
      .insert([
        {
          trek_id: body.trek_id,
          trek_date_id: body.trek_date_id || null,
          name: body.name,
          email: body.email,
          phone: body.phone,
          city: body.city || null,
          participants: body.participants || 1,
          emergency_name: body.emergency_name || null,
          emergency_phone: body.emergency_phone || null,
          notes: body.notes || null,
          payment_status: "pending",
        },
      ])
      .select()
      .single();

    if (insertError) {
      console.error("Insert booking error:", insertError);
      return NextResponse.json({ error: "Failed to save booking" }, { status: 500 });
    }

    // 3) Create PayU order (placeholder)
    // TODO: Replace with real PayU integration; for prototype we'll return a placeholder URL
    // Example: call PayU server API here to create order and get redirect URL.
    // Save payu_order_id returned by PayU in booking record (update booking).

    const payuPaymentUrl = process.env.NEXT_PUBLIC_PAYU_PLACEHOLDER_URL || "https://example.com/payment-placeholder";

    // Optional: update booking with payu_order_id if you have it
    // await supabaseServer.from("bookings").update({ payu_order_id: '...'}).eq("id", booking.id);

    // 4) Return booking id + payment url
    return NextResponse.json({
      booking: {
        id: booking.id,
        name: booking.name,
        email: booking.email,
      },
      paymentUrl: payuPaymentUrl,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
