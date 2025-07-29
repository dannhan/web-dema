"use client";

import * as React from "react";
import { Loader2Icon } from "lucide-react";

import { cn } from "@/lib/utils";
import { useConfirmationStore } from "@/store/confirmation";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

const ConfirmationDialog = () => {
  const {
    open,
    title,
    description,
    cancelLabel,
    actionLabel,
    onAction,
    closeConfirmation,
    pending,
    setPending,
  } = useConfirmationStore();

  const handleAction = async () => {
    if (onAction) {
      setPending(true);
      try {
        await onAction();
      } finally {
        closeConfirmation();
        setPending(false);
      }
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={closeConfirmation}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            className="cursor-pointer"
            disabled={pending}
            onClick={closeConfirmation}
          >
            {cancelLabel || "Cancel"}
          </AlertDialogCancel>
          <Button
            variant="destructive"
            className="relative cursor-pointer has-[>svg]:px-4"
            onClick={handleAction}
            disabled={pending}
          >
            {pending && (
              <Loader2Icon className="absolute left-1/2 mr-2 h-4 w-4 -translate-x-1/2 animate-spin" />
            )}
            <span className={cn(pending && "opacity-0")}>
              {actionLabel || "Continue"}
            </span>
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default ConfirmationDialog;
