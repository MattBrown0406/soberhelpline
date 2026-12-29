import { playLive, playUrl } from "@/lib/googlePlay";
import AppStoreBadge, { SOBER_HELPLINE_APP_STORE_URL } from "@/components/AppStoreBadge";
import { trackConversionEvent } from "@/lib/conversionTracking";

interface SoberHelplineAppStoreBadgeProps {
  className?: string;
  height?: number;
  source: string;
}

const SoberHelplineAppStoreBadge = ({ className = "", height = 44, source }: SoberHelplineAppStoreBadgeProps) => (
  <div className={`inline-flex flex-wrap items-center gap-3 ${className}`}>
    <AppStoreBadge
      appStoreUrl={SOBER_HELPLINE_APP_STORE_URL}
      ariaLabel="Download the Sober Helpline app on the App Store"
      height={height}
      onClick={() => trackConversionEvent("sober_helpline_app_store_click", { source })}
    />
    {playLive && (
      <a
        className="inline-flex items-center justify-center rounded-md border border-white/60 bg-black px-4 font-semibold text-white hover:opacity-80"
        style={{ minHeight: height }}
        href={playUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download Sober Helpline on Google Play"
        onClick={() => trackConversionEvent("sober_helpline_app_store_click", { source, store: "google_play" })}
      >
        Get it on Google Play
      </a>
    )}
  </div>
);

export default SoberHelplineAppStoreBadge;
