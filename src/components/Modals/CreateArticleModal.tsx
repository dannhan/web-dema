import * as React from "react";
import { useSearchParams } from "next/navigation";

import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { EditorContent } from "@tiptap/react";
import { SquarePenIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import useMinimalTiptapEditor from "@/components/ui/minimal-tiptap/hooks/use-minimal-tiptap";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { MeasuredContainer } from "@/components/ui/minimal-tiptap/components/measured-container";
import { Toolbar } from "@/components/ui/minimal-tiptap";

import type { DraftControlsHandle } from "@/components/DraftControls";
import Modal from "@/components/Common/Modal";
import DraftControls from "@/components/DraftControls";
import CreateArticleModalHeader from "@/components/Modals/CreateArticleModalHeader";

function CreateArticleModal({
  showModal,
  setShowModal,
}: {
  showModal: boolean;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const draftControlsRef = React.useRef<DraftControlsHandle>(null);
  const searchParams = useSearchParams();
  const revisionId = searchParams.get("edit");

  const trpc = useTRPC();
  const { data: draft } = useQuery({
    ...trpc.articles.drafts.getById.queryOptions({ id: revisionId ?? "" }),
    enabled: revisionId !== null,
  });

  const form = useForm<{ contentHtml: string }>({
    defaultValues: { contentHtml: draft?.draftRevision?.contentHtml ?? "" },
  });

  const editor = useMinimalTiptapEditor({
    placeholder: "Start writing here...",
    output: "html",
    autofocus: true,
    editable: true,
    editorClassName: "px-5",
    value: form.watch("contentHtml"), // bind initial value
    onUpdate: (value) => {
      form.setValue("contentHtml", value as string, {
        shouldValidate: true,
        shouldDirty: true,
      });
    },
  });

  if (!editor) {
    return null;
  }

  return (
    <Modal
      showModal={showModal}
      setShowModal={setShowModal}
      onClose={async () => {
        await draftControlsRef.current?.onClose();
      }}
      className="max-w-screen-lg overflow-hidden rounded-xl border-none p-0"
    >
      <Form {...form}>
        <form>
          <CreateArticleModalHeader
            onClose={async () => {
              setShowModal(false);
              await draftControlsRef.current?.onClose();
            }}
          >
            <DraftControls
              ref={draftControlsRef}
              onDraftSelect={(content) => editor.commands.setContent(content)}
            />
          </CreateArticleModalHeader>
          <FormField
            control={form.control}
            name="contentHtml"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <MeasuredContainer
                    as="div"
                    name="editor"
                    className={cn(
                      "font-merriweather h-full w-full overflow-auto",
                    )}
                  >
                    <EditorContent
                      value={field.value}
                      onChange={field.onChange}
                      editor={editor}
                      className={cn(
                        "minimal-tiptap-editor",
                        "max-md:max-h-[calc(100dvh-200px)] max-md:min-h-[min(566px,_calc(100dvh-200px))]",
                        "md:[&>div]:max-h-[calc(100dvh-200px)] md:[&>div]:min-h-[min(566px,_calc(100dvh-200px))]",
                      )}
                    />
                    <Toolbar
                      editor={editor}
                      className="border-t border-b-0 bg-muted/50"
                    />
                  </MeasuredContainer>
                </FormControl>
              </FormItem>
            )}
          />
        </form>
      </Form>
    </Modal>
  );
}

function CreateArticleButton({
  setShowModal,
}: {
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <Button onClick={() => setShowModal(true)} className="cursor-pointer">
      <SquarePenIcon /> Write Article
    </Button>
  );
}

export function useCreateArticleModal() {
  const [showModal, setShowModal] = React.useState(false);

  const CreateArticleModalCallback = React.useCallback(() => {
    return (
      <CreateArticleModal showModal={showModal} setShowModal={setShowModal} />
    );
  }, [showModal]);

  const CreateArticleButtonCallback = React.useCallback(() => {
    return <CreateArticleButton setShowModal={setShowModal} />;
  }, []);

  return React.useMemo(
    () => ({
      showModal,
      setShowModal,
      CreateArticleModal: CreateArticleModalCallback,
      CreateArticleButton: CreateArticleButtonCallback,
    }),
    [showModal, CreateArticleModalCallback, CreateArticleButtonCallback],
  );
}
