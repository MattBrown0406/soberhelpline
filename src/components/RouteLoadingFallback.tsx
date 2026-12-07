import { useLocation } from "react-router-dom";
import LoadingSpinner from "@/components/LoadingSpinner";
import { prerenderedMainFor } from "@/lib/prerenderedMain";

// While a page's code loads, show the text the build already sent for this
// address (if any) rather than a spinner.
const RouteLoadingFallback = () => {
  const { pathname } = useLocation();
  const html = prerenderedMainFor(pathname);
  if (!html) return <LoadingSpinner />;
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
};

export default RouteLoadingFallback;
