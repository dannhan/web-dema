import { create } from "zustand";

interface ConfirmationState {
  open: boolean;
  pending: boolean;
  title: string | null;
  description: string | null;
  cancelLabel: string | null;
  actionLabel: string | null;
  onAction: (() => Promise<void> | void) | null;
  onCancel: (() => void) | null;
}

interface ConfirmationActions {
  openConfirmation: (data: {
    title: string;
    description: string;
    cancelLabel?: string;
    actionLabel?: string;
    onAction?: () => Promise<void> | void;
    onCancel?: () => void;
  }) => void;
  closeConfirmation: () => void;
  setPending: (pending: boolean) => void;
}

export const useConfirmationStore = create<
  ConfirmationState & ConfirmationActions
>((set) => ({
  open: false,
  pending: false,
  title: null,
  description: null,
  cancelLabel: null,
  actionLabel: null,
  onAction: null,
  onCancel: null,
  openConfirmation: (data) =>
    set(() => ({
      open: true,
      pending: false,
      title: data.title,
      description: data.description,
      cancelLabel: data.cancelLabel,
      actionLabel: data.actionLabel,
      onAction: data.onAction,
      onCancel: data.onCancel,
    })),
  closeConfirmation: () => {
    set((state) => ({
      ...state,
      open: false,
      pending: false,
    }));
  },
  setPending: (pending) => set({ pending }),
}));
