"use client";

import { useActionState } from "react";
import { updateUserRole } from "@/app/actions/admin";
import type { Role } from "@/lib/types";
import { SubmitButton } from "../form-bits";
import { useActionToast } from "../toast";

export function RoleForm({ userId, makeAdmin }: { userId: number; makeAdmin: boolean }) {
  const role: Role = makeAdmin ? "admin" : "user";
  const [state, action] = useActionState(() => updateUserRole(userId, role), {});
  useActionToast(state);
  return (
    <form action={action}>
      <SubmitButton className="btn-secondary btn-sm" pendingText="…">
        {makeAdmin ? "Make admin" : "Remove admin"}
      </SubmitButton>
    </form>
  );
}
