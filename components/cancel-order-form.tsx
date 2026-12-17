"use client";

import { useActionState } from "react";
import { cancelOrder } from "@/app/actions/orders";
import { SubmitButton } from "./form-bits";
import { useActionToast } from "./toast";

export function CancelOrderForm({ number }: { number: string }) {
  const [state, action] = useActionState(cancelOrder.bind(null, number), {});
  useActionToast(state);
  return (
    <form action={action} className="mt-6">
      <SubmitButton className="btn-danger" pendingText="Cancelling…">Cancel order</SubmitButton>
    </form>
  );
}
