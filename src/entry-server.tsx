import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';
import {
  ALL_PRERENDER_ROUTES,
  SITEMAP_ROUTES,
  SITE_URL,
  getRouteMeta,
  type RouteMeta
} from './data/routeMeta';

export interface PrerenderResult {
  html: string;
  meta: RouteMeta;
}

export function renderRoute(url: string): PrerenderResult {
  const html = renderToString(
    <StaticRouter location={url}>
      <AppShell />
    </StaticRouter>
  );
  const meta = getRouteMeta(url);
  return { html, meta };
}

export { ALL_PRERENDER_ROUTES, SITEMAP_ROUTES, SITE_URL };
