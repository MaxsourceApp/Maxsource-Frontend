import type { Metadata } from "next";

export interface WordPressPage extends WordPressMetadataSource {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  acf?: {
    background_imagevideo?: unknown;
    banner_small_title?: string;
    banner_title?: string;
    banner_description?: string;
    banner_button_text?: string;
    apply_now?: string;
    call_to_action?: string;
    thankyou_steps_title?: string;
    thankyou_step_column_1?: string;
    thankyou_step_column_2?: string;
    thankyou_step_column_3?: string;
    core_our_services_title?: string;
    our_core_services?: string;
    core_service_why_maxsource_title?: string;
    core_service_why_maxsource?: string;
    engagement_models_title?: string;
    engagement_models_tab_1?: string;
    engagement_models_tab_2?: string;
    engagement_models_tab_3?: string;
    engagement_models_tab_4?: string;
    how_we_deliver_title?: string;
    how_we_deliver_column_1?: string;
    how_we_deliver_column_2?: string;
    how_we_deliver_column_3?: string;
    our_presence_title?: string;
    our_presence_tab_1?: string;
    our_presence_tab_2?: string;
    our_presence_tab_3?: string;
    global_description?: string;
    our_expertise_title?: string;
    core_expertise?: string;
    under_one_roof?: string;
    wo_we_are_title?: string;
    wo_we_are_column_1?: string;
    wo_we_are_column_2?: string;
    wo_we_are_column_3?: string;
    schedule_a_free_call?: string;
    vision_and_mission_title?: string;
    vision?: string;
    mission?: string;
    working_with_maxsource_title?: string;
    working_with_maxsource_column_1?: string;
    working_with_maxsource_column_2?: string;
    working_with_maxsource_column_3?: string;
    working_with_maxsource_column_4?: string;
    working_with_maxsource_column_5?: string;
    working_with_maxsource_column_6?: string;
    working_with_maxsource_button?: string;
    why_maxsource?: string;
    partnership_title?: string;
    partnership_count?: string;
    partnership_benefits_title?: string;
    partnership_benefits_column_1?: string;
    partnership_benefits_column_2?: string;
    partnership_benefits_column_3?: string;
    partnership_benefits_column_4?: string;
    remote_team_benefits_title?: string;
    remote_team_benefits_column_1?: string;
    remote_team_benefits_column_2?: string;
    remote_team_benefits_column_3?: string;
    remote_team_benefits_column_4?: string;
    remote_team_benefits_column_5?: string;
    remote_team_benefits_column_6?: string;
    remote_team_expertise_title?: string;
    remote_team_expertise_column_1?: string;
    remote_team_expertise_column_2?: string;
    remote_team_expertise_column_3?: string;
    remote_team_expertise_column_4?: string;
    remote_team_expertise_column_5?: string;
    remote_team_expertise_column_6?: string;
    expertise_button?: string;
    process_title?: string;
    process_counts?: string;
    open_roles_title?: string;
    technologies_title?: string;
    technologies_01?: string;
    technologies_02?: string;
    technologies_03?: string;
    technologies_04?: string;
    technologies_05?: string;
    trusted_by_logo?: string;
    what_we_build_title?: string;
    what_we_build_column_1?: string;
    what_we_build_column_2?: string;
    what_we_build_column_3?: string;
    what_we_build_column_4?: string;
    what_we_build_column_5?: string;
    what_we_build_column_6?: string;
    our_strengths_small_title?: string;
    our_strengths_title?: string;
    our_strengths_column_1?: string;
    our_strengths_column_2?: string;
    our_strengths_column_3?: string;
    benefits_title?: string;
    benefits_count?: string;
    faq_small_title?: string;
    faq_title?: string;
    faq?: string;
    metrics_value_1?: string;
    metrics_title_1?: string;
    metrics_value_2?: string;
    metrics_title_2?: string;
    metrics_value_3?: string;
    metrics_title_3?: string;
    metrics_value_4?: string;
    metrics_title_4?: string;
    small_title?: string;
    title?: string;
    description?: string;
    column_1?: string;
    column_2?: string;
    column_3?: string;
    column_4?: string;
    column_5?: string;
    column_6?: string;
    industries_small_title?: string;
    industries_title?: string;
    industries_description?: string;
    industries_column_1?: string;
    industries_column_2?: string;
    industries_column_3?: string;
    industries_column_4?: string;
    industries_column_5?: string;
    industries_column_6?: string;
    industries_column_7?: string;
    industries_column_8?: string;
  };
  _embedded?: WordPressEmbeddedData;
}

export interface WordPressSeoHead {
  title?: string;
  description?: string;
  keywords?: string | string[];
  og_title?: string;
  og_description?: string;
  og_site_name?: string;
  og_image?: { url: string }[];
  twitter_card?: string;
}

export interface WordPressEmbeddedData {
  "wp:featuredmedia"?: { source_url: string; alt_text?: string }[];
}

export interface WordPressMetadataSource {
  yoast_keywords?: string;
  yoast_head_json?: WordPressSeoHead;
  _embedded?: WordPressEmbeddedData;
}

export interface WordPressPageRoute {
  id: number;
  slug: string;
  parent: number;
  title: { rendered: string };
}

function decodeMetadataText(value: string) {
  const namedEntities: Record<string, string> = {
    amp: "&",
    apos: "'",
    gt: ">",
    lt: "<",
    nbsp: " ",
    quot: '"',
  };

  return value.replace(
    /&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,
    (entity, token: string) => {
      if (token.startsWith("#")) {
        const isHex = token[1]?.toLowerCase() === "x";
        const codePoint = Number.parseInt(
          token.slice(isHex ? 2 : 1),
          isHex ? 16 : 10,
        );
        return Number.isInteger(codePoint) &&
          codePoint >= 0 &&
          codePoint <= 0x10ffff
          ? String.fromCodePoint(codePoint)
          : entity;
      }

      return namedEntities[token.toLowerCase()] ?? entity;
    },
  );
}

export function buildWordPressMetadata(
  source: WordPressMetadataSource,
  fallback: { title?: string; description?: string } = {},
  openGraphType: "website" | "article" = "website",
): Metadata {
  const seo = source.yoast_head_json;
  const featuredImage = source._embedded?.["wp:featuredmedia"]?.[0];
  const imageUrl =
    featuredImage?.source_url ??
    seo?.og_image?.[0]?.url.replace(/^http:\/\//i, "https://");
  const rawTitle = seo?.title ?? fallback.title;
  const rawDescription = seo?.description ?? fallback.description;
  const title = rawTitle ? decodeMetadataText(rawTitle) : undefined;
  const description = rawDescription
    ? decodeMetadataText(rawDescription)
    : undefined;
  const siteName = seo?.og_site_name
    ? decodeMetadataText(seo.og_site_name)
    : undefined;
  const rawKeywords = source.yoast_keywords ?? seo?.keywords;
  const keywords = Array.isArray(rawKeywords)
    ? rawKeywords.map(decodeMetadataText)
    : rawKeywords
      ? decodeMetadataText(rawKeywords)
      : undefined;
  const openGraphTitle = seo?.og_title
    ? decodeMetadataText(seo.og_title)
    : undefined;
  const openGraphDescription = seo?.og_description
    ? decodeMetadataText(seo.og_description)
    : undefined;

  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    ...(keywords ? { keywords } : {}),
    ...(siteName ? { applicationName: siteName } : {}),
    openGraph: {
      type: openGraphType,
      ...(openGraphTitle || title
        ? { title: openGraphTitle ?? title }
        : {}),
      ...(openGraphDescription || description
        ? { description: openGraphDescription ?? description }
        : {}),
      ...(siteName ? { siteName } : {}),
      ...(imageUrl
        ? {
            images: [
              {
                url: imageUrl,
                alt: featuredImage?.alt_text ?? title ?? siteName,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: seo?.twitter_card === "summary" ? "summary" : "summary_large_image",
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}

export async function getWordPressPageMetadata(
  slug: string,
  fallback: { title?: string; description?: string } = {},
): Promise<Metadata> {
  const page = await getWordPressPage(slug);
  if (!page) {
    return fallback;
  }

  return buildWordPressMetadata(page, fallback);
}

function getPagesApiUrl() {
  const apiUrl = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;
  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_WORDPRESS_API_URL is not configured.");
  }

  return new URL(`${apiUrl.replace(/\/$/, "")}/pages`);
}

async function fetchWordPress(url: string, init?: RequestInit): Promise<Response> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      return await fetch(url, init);
    } catch (error) {
      lastError = error;
      if (attempt < 3) {
        await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
      }
    }
  }

  const details =
    lastError instanceof Error ? lastError.message : String(lastError);
  throw new Error(`WordPress request failed after 3 attempts: ${details}`);
}

export async function getWordPressPage(slug: string): Promise<WordPressPage | null> {
  const url = getPagesApiUrl();
  url.searchParams.set("slug", slug);
  url.searchParams.set("_embed", "1");
  const response = await fetchWordPress(url.toString(), {
    cache: process.env.NODE_ENV === "development" ? "no-store" : "force-cache",
  });

  if (!response.ok) {
    throw new Error(`WordPress returned ${response.status} for page "${slug}".`);
  }

  const pages: WordPressPage[] = await response.json();
  return pages.find((page) => page.slug === slug) ?? null;
}

function isWordPressPageRoute(value: unknown): value is WordPressPageRoute {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  const page = value as Record<string, unknown>;
  const title = page.title;
  return (
    typeof page.id === "number" &&
    typeof page.slug === "string" &&
    typeof page.parent === "number" &&
    typeof title === "object" &&
    title !== null &&
    "rendered" in title &&
    typeof title.rendered === "string"
  );
}

export function getWordPressPagePathSegments(
  page: WordPressPageRoute,
  pagesById: ReadonlyMap<number, WordPressPageRoute>,
) {
  const segments: string[] = [];
  const visited = new Set<number>();
  let current: WordPressPageRoute | undefined = page;

  while (current && !visited.has(current.id)) {
    visited.add(current.id);
    segments.unshift(current.slug);
    current = current.parent ? pagesById.get(current.parent) : undefined;
  }

  return segments;
}

export async function getWordPressPageRoutes(): Promise<WordPressPageRoute[]> {
  const url = getPagesApiUrl();
  url.searchParams.set("per_page", "100");
  url.searchParams.set("_fields", "id,slug,parent,title");

  const pages: WordPressPageRoute[] = [];
  let totalPages = 1;

  for (let page = 1; page <= totalPages; page += 1) {
    url.searchParams.set("page", String(page));
    const response = await fetchWordPress(url.toString(), {
      cache: "force-cache",
    });
    if (!response.ok) {
      throw new Error(`WordPress returned ${response.status} while listing pages.`);
    }

    const data: unknown = await response.json();
    if (!Array.isArray(data) || !data.every(isWordPressPageRoute)) {
      throw new Error("WordPress returned an invalid page list.");
    }

    pages.push(...data);
    const responseTotalPages = Number(response.headers.get("X-WP-TotalPages"));
    if (Number.isInteger(responseTotalPages) && responseTotalPages > 0) {
      totalPages = responseTotalPages;
    }
  }

  return pages;
}
