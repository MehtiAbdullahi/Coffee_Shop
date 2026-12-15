import React from "react";

import {
  AlertDialogTrigger,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialog,
} from "../ui/alert-dialog";
import BtnLoader from "../ui/BtnLoader";

interface DialogModalProps {
  open: boolean;
  setOpen: (value: boolean) => void;
  loading: boolean;
  functionHandler: (
    value: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => void;
  btnText: string;
  boxTitle: string;
  boxText: string;
  btnCancel: string;
  btnConfirm: string;
  btnClass: string;
  btnCancelClass: string;
  btnConfirmClass: string;
  boxClass: string;
}

const DialogModal = ({
  open,
  setOpen,
  loading,
  functionHandler,
  btnText,
  boxTitle,
  boxText,
  btnCancel,
  btnConfirm,
  btnClass,
  btnCancelClass,
  btnConfirmClass,
  boxClass,
}: DialogModalProps) => {
  return (
    <AlertDialog open={open} onOpenChange={(v) => !loading && setOpen(v)}>
      <AlertDialogTrigger className={btnClass}>{btnText}</AlertDialogTrigger>
      <AlertDialogContent className={boxClass}>
        <AlertDialogHeader>
          <AlertDialogTitle>{boxTitle}</AlertDialogTitle>
          <AlertDialogDescription>{boxText}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className={btnCancelClass} disabled={loading}>
            {btnCancel}
          </AlertDialogCancel>
          <AlertDialogAction
            className={btnConfirmClass}
            disabled={loading}
            onClick={(e) => functionHandler(e)}
          >
            {loading ? <BtnLoader /> : `${btnConfirm}`}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DialogModal;
