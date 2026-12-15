"use client";

import { deleteProduct } from "@/services/products/deleteProduct";
import { useState } from "react";
import { toast } from "sonner";
import DialogModal from "../dialog-modal/DialogModal";

export default function DeleteProductButton({
  productId,
}: {
  productId: number;
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) => {
    e.preventDefault();
    setLoading(true);
    try {
      await deleteProduct({ productId });
      toast.success("Product deleted.");
      setOpen(false);
    } catch (error) {
      console.error("Delete Product Error:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not delete the product.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <DialogModal
        btnText="Delete"
        boxText="This cannot be undone."
        boxTitle="Delete this product?"
        btnCancel="No"
        btnConfirm="Yes, Delete"
        functionHandler={handleDelete}
        loading={loading}
        open={open}
        setOpen={setOpen}
        boxClass="bg-bg-primary"
        btnConfirmClass="cursor-pointer text-white hover:scale-105 active:scale-100"
        btnCancelClass="cursor-pointer hover:scale-105 active:scale-100"
        btnClass="rounded-sm bg-red-400 p-2 transition text-white active:scale-95"
      />
    </>
  );
}
