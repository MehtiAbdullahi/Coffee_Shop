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
          className="bg-primary group hover:shadow-primary/50 relative flex w-full cursor-pointer items-center gap-2 rounded-md p-2 text-sm text-nowrap text-white transition-all hover:scale-105 hover:shadow-md active:scale-100"
          disabled={isPending}
        >
          {isPending ? (
            <BtnLoader size="sm" />
          ) : (
            <>
              <span>Log out</span>
              <TbLogout size={18} />
            </>
          )}
        </button>
      </form>
      {state.error && <div className="absolute h-28 w-150">{state.error}</div>}
    </div>
  );
};

export default LogoutBtn;
