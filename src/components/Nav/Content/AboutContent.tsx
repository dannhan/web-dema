import { cn } from "@/lib/utils";

import { PROFIL_BEM_UNIVERSITAS } from "./content";
import { ContentLinkCard, contentHeadingClassName } from "./Shared";

export default function AboutContent() {
  return (
    <div className="grid w-[520px] gap-0 px-6 py-4">
      <div>
        <p className={cn(contentHeadingClassName, "mb-2 uppercase")}>
          Profile BEM Universitas
        </p>
        <div className="flex flex-col gap-0.5">
          {PROFIL_BEM_UNIVERSITAS.map(
            ({ icon: Icon, title, description, href }) => (
              <ContentLinkCard
                key={href}
                className="-mx-2"
                href={href}
                icon={
                  <div className="shrink-0 rounded-md border border-neutral-200 bg-white/50 p-2.5 dark:border-white/20 dark:bg-white/10">
                    <Icon className="size-4 text-neutral-600 transition-colors dark:text-white/60" />
                  </div>
                }
                title={title}
                description={description}
              />
            ),
          )}
        </div>
      </div>
    </div>
  );
}
