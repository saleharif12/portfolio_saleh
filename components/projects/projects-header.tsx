"use client";

import { type FC } from "react";
import { SectionHeader } from "@/components/ui/section-header";
import { padIndex } from "@/helpers/format-helpers";
import { useLanguage } from "@/context/language-context";

export const ProjectsHeader: FC<{ total: number }> = ({ total }) => {
  const { t } = useLanguage();

  return (
    <div className="c-space pt-16 sm:pt-20 md:pt-24 lg:pt-28">
      <SectionHeader
        eyebrow={`${t.projects.badge} · ${padIndex(total)}`}
        title={
          <>
            {t.projects.heading}{" "}
            <span className="text-gradient">{t.projects.headingAccent}</span>
          </>
        }
        hint={[t.projects.eyebrow, t.projects.badge]}
      />
    </div>
  );
};
