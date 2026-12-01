import { logoutAction, authStateType } from "@/actions/auth";
import BtnLoader from "@/components/ui/BtnLoader";
import React, { useActionState } from "react";

// Icons
import { TbLogout } from "react-icons/tb";

const initialState: authStateType = {
  error: null,
};

const LogoutBtn = () => {
  const [state, formAction, isPending] = useActionState(
    logoutAction,
    initialState,
  );

  return (
    <div className="flex items-center justify-center">
      <form action={formAction}>
        <button
          type="submit"
          className="bg-primary group text-md hover:shadow-primary/50 relative flex cursor-pointer items-center rounded-md p-2 text-nowrap text-white transition-all hover:scale-105 hover:shadow-md active:scale-100"
          disabled={isPending}
        >
          {isPending ? <BtnLoader size="sm" /> : <TbLogout />}
          <span className="bg-primary pointer-events-none absolute top-1/2 left-full ml-3 -translate-y-1/2 rounded-md px-2 py-1 text-xs whitespace-nowrap text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            Log out
          </span>
        </button>
      </form>
      {state.error && <div className="absolute h-28 w-150">{state.error}</div>}
    </div>
  );
};

export default LogoutBtn;
