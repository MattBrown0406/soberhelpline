import { Link } from "react-router-dom";
import { BookOpen, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackConversionEvent } from "@/lib/conversionTracking";
import MondayInvite from "@/components/MondayInvite";

// The same wording every other page uses for the size of the library.
const librarySize = "60+";

/**
 * Shown to visitors who are not members at the end of a library guide that is
 * open to everyone. The free Monday meeting comes first, because talking with
 * other families is the next step that helps most; the membership follows as
 * a short note on where the guide comes from.
 */
const GuideMembershipPrompt = ({ path }: { path: string }) => (
  <aside
    className="container mx-auto max-w-4xl px-4 pb-12 print:hidden"
    aria-label="Next steps after this guide"
  >
    <MondayInvite source="library_guide_end" />
    <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="min-w-0 text-sm leading-relaxed text-muted-foreground">
        <span className="mb-1 flex items-center gap-2 font-semibold text-foreground">
          <BookOpen className="h-4 w-4 text-logo-blue" aria-hidden="true" />
          This guide is one of {librarySize} in the family membership
        </span>
        You can read this one free. Members get the whole library as a path with their place saved, a private
        family forum, and recordings of past Monday meetings. Seven days free, then $9.99 a month.
      </p>
      <Link
        to="/family-membership"
        onClick={() => trackConversionEvent("membership_click", { source: "library_guide_end", guide: path })}
        className="shrink-0"
      >
        <Button variant="outline" className="w-full max-w-full h-auto min-h-10 whitespace-normal gap-2 sm:w-auto">
          See what membership includes
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </Link>
    </div>
  </aside>
);

export default GuideMembershipPrompt;
