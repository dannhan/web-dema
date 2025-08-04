import { create } from "zustand";

interface EditorState {
  content: string | null;
}

interface EditorActions {
  setContent: (content: string) => void;
}

export const useEditorStore = create<EditorState & EditorActions>((set) => ({
  content: null,
  setContent: (content) => set({ content }),
}));
