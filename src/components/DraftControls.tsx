import {
  type ForwardedRef,
  useState,
  useEffect,
  useMemo,
  useImperativeHandle,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";

import type { inferProcedureOutput } from "@trpc/server";
import type { AppRouter } from "@/server/api/root";

import { nanoid } from "nanoid";
import { toast } from "sonner";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { useFormContext } from "react-hook-form";
import { useDebouncedCallback } from "use-debounce";
import {
  ChevronDownIcon,
  CircleCheckIcon,
  Loader2Icon,
  XIcon,
} from "lucide-react";
import { InfoCircledIcon } from "@radix-ui/react-icons";

import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { timeAgo } from "@/lib/functions/timeAgo";

export type DraftControlsHandle = {
  onSubmitSuccessful: () => void;
  onClose: () => Promise<void>;
};

export type Draft = inferProcedureOutput<
  AppRouter["articles"]["drafts"]["getAll"]
>[number];

export default function DraftControls({
  ref,
  onDraftSelect,
}: {
  ref: ForwardedRef<DraftControlsHandle>;
  onDraftSelect?: (content: string) => void;
}) {
  const router = useRouter();

  // WARN: might cause a bug with how we handle id here
  const searchParams = useSearchParams();
  const revisionId = searchParams.get("edit");

  const {
    watch,
    getValues,
    setValue,
    formState: { isDirty },
  } = useFormContext<{ contentHtml: string }>();

  const [sessionId, setSessionId] = useState(() => revisionId || nanoid());
  const [isSavePending, setIsSavePending] = useState(false);
  const [hasSaved, setHasSaved] = useState(false);
  const [openPopover, setOpenPopover] = useState(false);

  const queryClient = useQueryClient();
  const trpc = useTRPC();
  const { data: allDrafts } = useQuery(
    trpc.articles.drafts.getAll.queryOptions(),
  );
  const { mutate: saveDraft, mutateAsync: saveDraftAsync } = useMutation(
    trpc.articles.drafts.save.mutationOptions({
      onSuccess: () => {
        setIsSavePending(false);
        setHasSaved(true);
      },
      onError: () => {
        setIsSavePending(false);
        toast.error("Autosave failed", {
          description:
            "There was an error while autosaving your changes. Please try again.",
        });
      },
    }),
  );

  const drafts = useMemo(() => {
    return (allDrafts || [])
      .filter((draft) => draft.draftRevisionId !== sessionId)
      .sort(
        (a, b) =>
          (b.draftRevision?.updatedAt.getTime() ?? b.updatedAt.getTime()) -
          (a.draftRevision?.updatedAt.getTime() ?? a.updatedAt.getTime()),
      );
  }, [allDrafts, sessionId]);

  const saveDraftDebounced = useDebouncedCallback(() => {
    saveDraft({ ...getValues(), id: sessionId });
  }, 1000);

  // Watch for form changes and save draft
  useEffect(() => {
    const { unsubscribe } = watch(() => {
      if (isDirty) {
        setIsSavePending(true);
        saveDraftDebounced();
      }
    });
    return () => unsubscribe();
  }, [watch, isDirty]);

  useImperativeHandle(ref, () => {
    return {
      onSubmitSuccessful() {
        // TODO: Remove the current draft when it's submitted
        // removeDraft(sessionId);
      },
      async onClose() {
        const newParams = new URLSearchParams(searchParams.toString());
        newParams.delete("edit");

        router.replace(`?${newParams.toString()}`);

        // WARN: invalidation should happen after saving
        if (isDirty) {
          const contentHtml = getValues("contentHtml");
          await saveDraftAsync({ contentHtml, id: sessionId ?? undefined });

          queryClient.invalidateQueries(
            trpc.articles.drafts.getAll.queryOptions(),
          );
        }
      },
    };
  }, [sessionId, isDirty]);

  return (isDirty && hasSaved) || drafts.length > 0 ? (
    <Popover open={openPopover} onOpenChange={setOpenPopover}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className={cn(
            "group h-7 w-fit animate-fade-in text-sm transition-colors",
            isDirty && hasSaved ? "pr-4 pl-3" : "pr-3 pl-4",
          )}
        >
          {isDirty && hasSaved ? (
            <div className="flex items-center justify-end gap-2">
              {isSavePending ? (
                <Loader2Icon className="size-3.5 animate-spin" />
              ) : (
                <CircleCheckIcon className="size-3.5" />
              )}
              {isSavePending ? "Saving..." : "Draft saved"}
            </div>
          ) : drafts.length > 0 ? (
            <div className="flex items-center justify-end gap-1">
              Drafts
              <ChevronDownIcon className="size-3.5 transition-transform duration-75 group-data-[state=open]:rotate-180" />
            </div>
          ) : null}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-full min-w-36 px-1 py-1 sm:w-auto"
        align="end"
      >
        {drafts.length > 0 ? (
          <span className="block pt-2 pb-2 pl-2.5 text-xs font-medium text-neutral-500">
            Restore drafts
          </span>
        ) : (
          <span className="flex gap-1 px-2.5 pt-2 pb-2 text-xs text-neutral-500">
            <InfoCircledIcon className="size-3.5" />
            Your drafts will appear here
          </span>
        )}
        {drafts.length > 0 && (
          <>
            {/* <AnimatedSizeContainer width={!isMobile} height> */}
            <ul className="scrollbar-hide grid max-h-40 overflow-y-auto">
              {drafts.map((draft) => (
                <DraftOption
                  key={draft.id}
                  draft={draft}
                  onSelect={() => {
                    const newSessionId = draft.draftRevisionId!;

                    // Update the sessionId state
                    setSessionId(newSessionId);
                    setOpenPopover(false);

                    // Update the URL's edit parameter
                    const newParams = new URLSearchParams(
                      searchParams.toString(),
                    );
                    newParams.set("edit", newSessionId);
                    router.replace(`?${newParams.toString()}`);

                    // Update form content
                    setValue(
                      "contentHtml",
                      draft.draftRevision?.contentHtml || "",
                    );
                    onDraftSelect?.(draft.draftRevision?.contentHtml || "");
                    toast.success("Draft restored!");
                  }}
                  // onDelete={() => removeDraft(draft.id)}
                />
              ))}
            </ul>
            {/* </AnimatedSizeContainer> */}
          </>
        )}
      </PopoverContent>
    </Popover>
  ) : null;
}

function DraftOption({
  draft,
  onSelect,
}: {
  draft: Draft;
  onSelect: () => void;
  onDelete?: () => void;
}) {
  const { isMobile } = useMediaQuery();

  // Memoize time so it doesn't change on rerender
  const time = useMemo(
    () =>
      timeAgo(draft.draftRevision?.updatedAt ?? draft.updatedAt, {
        withAgo: !isMobile,
      }),
    [draft.draftRevision?.updatedAt, draft.updatedAt, isMobile],
  );

  return (
    <li
      key={draft.id}
      role="button"
      className="group flex items-center justify-between gap-2 overflow-hidden rounded py-1.5 pr-1.5 pl-2 text-sm transition-colors hover:bg-accent sm:gap-1"
      onClick={() => {
        onSelect();
      }}
    >
      <div className="flex min-w-0 grow items-center justify-between gap-4 sm:gap-8">
        <div className="flex max-w-40 min-w-0 min-w-32 items-center gap-1.5 sm:gap-2.5">
          <RestoreDraftIcon className="size-3.5 shrink-0 text-muted-foreground" />
          {draft.title !== "" ? (
            <span className="truncate text-foreground">{draft.title}</span>
          ) : (
            <span className="text-muted-foreground">Untitled</span>
          )}
        </div>
        <span className="text-xs whitespace-nowrap text-muted-foreground">
          {time}
        </span>
      </div>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          // window.confirm("Are you sure you want to delete this draft?")
          //   onDelete();
        }}
        className="p-1 text-neutral-400 transition-colors hover:text-neutral-500"
        title="Delete draft"
      >
        <XIcon className="size-3.5" />
      </button>
    </li>
  );
}

function RestoreDraftIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      height="18"
      width="18"
      viewBox="0 0 18 18"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g fill="currentColor">
        <polyline
          fill="none"
          points="9 4.75 9 9 12.25 11.25"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
        <g className="origin-center group-hover:rotate-[360deg] group-hover:transition-transform group-hover:duration-500">
          <polyline
            fill="none"
            points="1.88 14.695 2.288 11.75 5.232 12.157"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path
            d="M1.75,9C1.75,4.996,4.996,1.75,9,1.75s7.25,3.246,7.25,7.25-3.246,7.25-7.25,7.25c-3.031,0-5.627-1.86-6.71-4.5"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
      </g>
    </svg>
  );
}
