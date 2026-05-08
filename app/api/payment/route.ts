import Razorpay from "razorpay";

export async function POST(req: Request): Promise<Response> {
  try {
    const body: { amount?: number; currency?: string } = await req.json();
    const { amount, currency = "INR" } = body;

    if (!amount || typeof amount !== "number" || amount <= 0) {
      return Response.json(
        { error: "Invalid amount provided" },
        { status: 400 }
      );
    }

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return Response.json(
        { error: "Razorpay credentials not configured" },
        { status: 500 }
      );
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const order = await razorpay.orders.create({
      amount: amount,
      currency: currency,
      receipt: `receipt_${Date.now()}`,
    });

    return Response.json(
      { orderId: order.id, amount: order.amount, currency: order.currency },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal server error";
    return Response.json(
      { error: message },
      { status: 500 }
    );
  }
}
