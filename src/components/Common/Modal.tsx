"use client";

import * as React from "react";

import * as VisuallyHidden from "@radix-ui/react-visually-hidden";
import { type Drawer as VaulDrawer } from "vaul";

import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from "@/components/ui/drawer";

export default function Modal({
  children,
  className,
  showModal,
  setShowModal,
  onClose,
  preventDefaultClose,
  drawerRootProps,
}: {
  children: React.ReactNode;
  className?: string;
  showModal?: boolean;
  setShowModal?: React.Dispatch<React.SetStateAction<boolean>>;
  onClose?: () => void;
  preventDefaultClose?: boolean;
  drawerRootProps?: React.ComponentProps<typeof VaulDrawer.Root>;
}) {
  const { isDesktop } = useMediaQuery();

  const closeModal = ({ dragged }: { dragged?: boolean } = {}) => {
    if (preventDefaultClose && !dragged) {
      return;
    }
    // fire onClose event if provided
    onClose?.();

    // if setShowModal is defined, use it to close modal
    if (setShowModal) {
      setShowModal(false);
    }
  };

  if (isDesktop) {
    return (
      <Dialog
        open={setShowModal ? showModal : true}
        onOpenChange={(open) => {
          if (!open) {
            closeModal();
          }
        }}
      >
        <DialogContent
          className={cn(
            "sm:max-w-screen-lg",
            // "fixed m-auto h-fit w-full sm:max-w-7xl",
            // "border border-neutral-200 bg-white p-0 shadow-xl sm:rounded-2xl",
            // "scrollbar-hide animate-scale-in overflow-y-auto",
            className,
          )}
        >
          <VisuallyHidden.Root>
            <DialogTitle>Modal</DialogTitle>
            <DialogDescription>This is a modal</DialogDescription>
          </VisuallyHidden.Root>
          {children}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer
      open={setShowModal ? showModal : true}
      onOpenChange={(open) => {
        if (!open) {
          closeModal({ dragged: true });
        }
      }}
      {...drawerRootProps}
    >
      <DrawerContent>
        <VisuallyHidden.Root>
          <DrawerTitle>Modal</DrawerTitle>
          <DrawerDescription>This is a modal</DrawerDescription>
        </VisuallyHidden.Root>
        {children}
      </DrawerContent>
    </Drawer>
  );
}
