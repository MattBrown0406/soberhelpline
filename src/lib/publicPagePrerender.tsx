import { renderToStaticMarkup } from 'react-dom/server';
import type { ComponentType } from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider, type HelmetServerState } from 'react-helmet-async';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from '@/components/ui/tooltip';
import Layout from '@/components/Layout';
import { StaticArticle } from '@/lib/articlePilot';

// Build-time only (scripts/prerender-routes.mjs). Renders one public page the
// way a signed-out visitor first sees it, so crawlers that do not run
// JavaScript read the real page text. Effects never run here: no data is
// fetched, nobody is signed in, and nothing is written. The browser app still
// replaces this markup with the live page when it starts.
// `pattern` is the route pattern for pages that read URL params (e.g.
// /family-addiction-answers/:answerSlug).
export function renderPublicPage(route: string, Page: ComponentType, pattern?: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToStaticMarkup(
    <HelmetProvider context={helmetContext}>
      <QueryClientProvider client={new QueryClient()}>
        <TooltipProvider>
          <MemoryRouter initialEntries={[route]}>
            <Layout>
              {pattern ? (
                <Routes>
                  <Route path={pattern} element={<Page />} />
                </Routes>
              ) : (
                <Page />
              )}
            </Layout>
          </MemoryRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>,
  );
  const helmet = helmetContext.helmet;
  return {
    html,
    scripts: helmet?.script?.toString() ?? '',
    meta: helmet?.meta?.toString() ?? '',
  };
}

export function renderArticlePage(route: string, article: string | number) {
  return renderPublicPage(route, () => <StaticArticle article={article} />);
}
