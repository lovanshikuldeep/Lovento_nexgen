"use client";

import { useActionState } from "react";
import { updateOrderStatus } from "@/app/actions/admin";
import { ORDER_STATUSES } from "@/lib/types";
import { STATUS_LABELS } from "@/lib/format";
import { SubmitButton } from "../form-bits";
import { useActionToast } from "../toast";

export function StatusForm({ number, current }: { number: string; current: string }) {
  const [state, action] = useActionState(updateOrderStatus.bind(null, number), {});
  useActionToast(state);
  return (
    <form action={action} className="flex items-center gap-2">
      <label className="sr-only" htmlFor={`status-${number}`}>Change status for {number}</label>
      <select id={`status-${number}`} name="status" defaultValue={current} className="input w-auto py-1.5 text-xs">
        {ORDER_STATUSES.map((s) => (
          <option key={s} value={s}>{STATUS_LABELS[s]}</option>
        ))}
      </select>
      <SubmitButton className="btn-secondary btn-sm" pendingText="…">Update</SubmitButton>
    </form>
  );
}
