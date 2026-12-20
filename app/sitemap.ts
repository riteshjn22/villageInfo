import { HOST } from "@/lib/constants/constants";
import {
  getAllStateSlugs,
  getContentDates,
  latestDate,
  sitemapKey,
} from "@/lib/data";
import { MetadataRoute } from "next";

export const revalidate = 86400; // once a day

interface StateSlug {
  state_slug: string;
  updatedAt?: string;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Slug + real updatedAt only (was full state documents via getStates()).
  // lastModified is the real last change of the state or its content block,
  // never "today" — a daily-changing date made Google/Bing re-crawl everything.
  const [states, contentDates] = (await Promise.all([
    getAllStateSlugs(),
    getContentDates(),
  ])) as [StateSlug[], Record<string, string>];

  // Guard against a non-array result (e.g. transient DB failure)
  const statesList = Array.isArray(states) ? states : [];

  const stateUrls: MetadataRoute.Sitemap = statesList.map((state) => {
    const lastmod = latestDate(
      state.updatedAt,
      contentDates[sitemapKey("state", state.state_slug)],
    );
    return {
      url: `${HOST}/${state.state_slug}`,
      ...(lastmod ? { lastModified: lastmod } : {}),
      changeFrequency: "monthly",
      priority: 1.0,
    };
  });

  // Home page lists the states, so it changes when any state does
  const homeLastmod = latestDate(
    ...statesList.map((s) => s.updatedAt),
    contentDates[sitemapKey("home")],
  );

  return [
    {
      url: HOST,
      ...(homeLastmod ? { lastModified: homeLastmod } : {}),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...stateUrls,
  ];
}
