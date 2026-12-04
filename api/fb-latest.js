const fs = require("fs");
const path = require("path");
const BUNDLED_FEED = require("../data/fb-feed.json");

const FEED_PATH = path.join(process.cwd(), "data", "fb-feed.json");
const DEFAULT_GROUP_URL = "https://facebook.com/groups/alsanay2014/";

function decodeEntities(str = "") {
  return String(str)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripHtml(html = "") {
  return decodeEntities(html)
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function isSafeHttpsUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return false;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      host.endsWith(".local")
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function classifyPost(text = "") {
  const t = text;
  if (/(غياب|إنذار|فصل|امتحان|جدول|تقييم|نتيجة|تنبيه|عاجل|قرار)/i.test(t)) {
    return {
      category: "announcements",
      tag: "بيان عاجل • جروب المدرسة",
      isUrgent: /(غياب|إنذار|عاجل|امتحان|تنبيه)/i.test(t),
    };
  }
  if (/(تكريم|الأول|أوائل|تتويج|فوز|بطولة|شهادة|جائزة)/i.test(t)) {
    return {
      category: "honors",
      tag: "لوحة الشرف • إنجاز مدرسي",
      isUrgent: false,
    };
  }
  return {
    category: "activities",
    tag: "نشاط مدرسي • جروب المدرسة",
    isUrgent: false,
  };
}

function deriveHeadline(titleRaw, bodyText) {
  const cleanTitle = stripHtml(titleRaw || "").trim();
  if (cleanTitle && cleanTitle.length >= 12 && !/^facebook/i.test(cleanTitle)) {
    return cleanTitle.slice(0, 120);
  }
  const firstLine = (bodyText || "").split(/\n|\.|،/)[0]?.trim() || "منشور رسمي من جروب المدرسة";
  return firstLine.length > 95 ? `${firstLine.slice(0, 92)}...` : firstLine;
}

function extractXmlTag(block, tagName) {
  const re = new RegExp(`<${tagName}[^>]*>([\\s\\S]*?)<\\/${tagName}>`, "i");
  const m = block.match(re);
  return m ? m[1] : "";
}

function extractImagesFromHtml(html = "", altTitle = "") {
  const imgs = [];
  const seen = new Set();
  const imgRegex = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
  let m;
  while ((m = imgRegex.exec(html)) !== null) {
    const src = decodeEntities(m[1]).trim();
    if (isSafeHttpsUrl(src) && !seen.has(src)) {
      seen.add(src);
      imgs.push({ src, alt: altTitle || "صورة مرفقة بالمنشور", label: `صورة ${imgs.length + 1}` });
    }
  }
  return imgs;
}

function parseRssOrAtomXml(xmlText) {
  const items = [];
  const itemBlocks = xmlText.match(/<(item|entry)\b[\s\S]*?<\/\1>/gi) || [];

  for (const block of itemBlocks.slice(0, 12)) {
    const rawTitle = extractXmlTag(block, "title");
    const rawDesc =
      extractXmlTag(block, "content:encoded") ||
      extractXmlTag(block, "content") ||
      extractXmlTag(block, "description") ||
      extractXmlTag(block, "summary");
    const rawDate =
      extractXmlTag(block, "pubDate") ||
      extractXmlTag(block, "published") ||
      extractXmlTag(block, "updated") ||
      extractXmlTag(block, "dc:date");

    let link = stripHtml(extractXmlTag(block, "link"));
    if (!link) {
      const atomLink = block.match(/<link[^>]+href=["']([^"']+)["'][^>]*>/i);
      if (atomLink) link = decodeEntities(atomLink[1]);
    }
    if (!isSafeHttpsUrl(link)) link = DEFAULT_GROUP_URL;

    const body = stripHtml(rawDesc) || stripHtml(rawTitle);
    if (!body) continue;

    const title = deriveHeadline(rawTitle, body);
    const images = [];
    const seenImg = new Set();

    const mediaMatches = [
      ...block.matchAll(/<(?:enclosure|media:content|media:thumbnail)[^>]+url=["']([^"']+)["'][^>]*>/gi),
    ];
    for (const mm of mediaMatches) {
      const url = decodeEntities(mm[1]).trim();
      if (isSafeHttpsUrl(url) && !seenImg.has(url)) {
        seenImg.add(url);
        images.push({ src: url, alt: title, label: `صورة ${images.length + 1}` });
      }
    }
    for (const imgObj of extractImagesFromHtml(decodeEntities(rawDesc), title)) {
      if (!seenImg.has(imgObj.src)) {
        seenImg.add(imgObj.src);
        images.push(imgObj);
      }
    }

    const parsedDate = new Date(stripHtml(rawDate));
    const publishedAt = Number.isNaN(parsedDate.getTime()) ? new Date().toISOString() : parsedDate.toISOString();
    const metaClass = classifyPost(`${title}\n${body}`);
    const idSeed = stripHtml(extractXmlTag(block, "guid")) || link || title;

    items.push({
      id: `rss-${Buffer.from(idSeed).toString("base64").replace(/[^a-z0-9]/gi, "").slice(0, 14)}`,
      publishedAt,
      category: metaClass.category,
      isUrgent: metaClass.isUrgent,
      isPinned: false,
      tag: metaClass.tag,
      title,
      body,
      images,
      permalink: link,
      metaStats: "مزامنة تلقائية حية عبر RSS",
      sourceType: "rss_auto",
    });
  }
  return items;
}

function parseJsonFeed(json) {
  const rawList = Array.isArray(json?.items)
    ? json.items
    : Array.isArray(json?.posts)
      ? json.posts
      : Array.isArray(json)
        ? json
        : [];

  return rawList
    .slice(0, 12)
    .map((entry, idx) => {
      const body = stripHtml(entry.content_text || entry.content_html || entry.description || entry.text || entry.title || "");
      if (!body) return null;
      const title = deriveHeadline(entry.title, body);
      const images = [];
      const candidates = [
        entry.image,
        entry.thumbnail,
        entry.full_picture,
        ...(Array.isArray(entry.attachments) ? entry.attachments.map((a) => a.url || a.src) : []),
      ].filter(Boolean);

      for (const c of candidates) {
        if (isSafeHttpsUrl(c) && !images.some((i) => i.src === c)) {
          images.push({ src: c, alt: title, label: `صورة ${images.length + 1}` });
        }
      }
      if (entry.content_html) {
        for (const hImg of extractImagesFromHtml(entry.content_html, title)) {
          if (!images.some((i) => i.src === hImg.src)) images.push(hImg);
        }
      }

      const d = new Date(entry.date_published || entry.publishedAt || entry.pubDate || entry.created_time || Date.now());
      const publishedAt = Number.isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
      const permalink = isSafeHttpsUrl(entry.url || entry.permalink || entry.link)
        ? entry.url || entry.permalink || entry.link
        : DEFAULT_GROUP_URL;
      const metaClass = classifyPost(`${title}\n${body}`);

      return {
        id: String(entry.id || `json-${idx}-${Date.now()}`),
        publishedAt,
        category: metaClass.category,
        isUrgent: metaClass.isUrgent,
        isPinned: false,
        tag: metaClass.tag,
        title,
        body,
        images,
        permalink,
        metaStats: "مزامنة تلقائية حية عبر JSON Feed",
        sourceType: "rss_auto",
      };
    })
    .filter(Boolean);
}

async function fetchWithTimeout(url, timeoutMs = 7000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        "User-Agent": "BanyMazarHighSchoolPortal/2.0 (+https://bany-mazar-high-school.vercel.app/)",
        Accept: "application/rss+xml, application/atom+xml, application/json, text/xml, text/html;q=0.9",
      },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.text();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchMetaGraphPosts(targetId, token) {
  const url = `https://graph.facebook.com/v21.0/${encodeURIComponent(
    targetId
  )}/feed?fields=id,message,created_time,full_picture,permalink_url,attachments{media,subattachments}&limit=6&access_token=${encodeURIComponent(
    token
  )}`;
  const raw = await fetchWithTimeout(url, 7000);
  const data = JSON.parse(raw);
  if (!Array.isArray(data?.data)) return [];
  return data.data
    .map((p) => {
      const body = (p.message || "").trim();
      if (!body) return null;
      const title = deriveHeadline("", body);
      const images = [];
      if (isSafeHttpsUrl(p.full_picture)) {
        images.push({ src: p.full_picture, alt: title, label: "صورة المنشور" });
      }
      const subs = p.attachments?.data?.[0]?.subattachments?.data || [];
      for (const s of subs) {
        const src = s?.media?.image?.src;
        if (isSafeHttpsUrl(src) && !images.some((i) => i.src === src)) {
          images.push({ src, alt: title, label: `صورة ${images.length + 1}` });
        }
      }
      const metaClass = classifyPost(body);
      return {
        id: `fb-${p.id}`,
        publishedAt: p.created_time || new Date().toISOString(),
        category: metaClass.category,
        isUrgent: metaClass.isUrgent,
        isPinned: false,
        tag: metaClass.tag,
        title,
        body,
        images,
        permalink: isSafeHttpsUrl(p.permalink_url) ? p.permalink_url : DEFAULT_GROUP_URL,
        metaStats: "مزامنة رسمية عبر Meta Graph API",
        sourceType: "graph_api",
      };
    })
    .filter(Boolean);
}

function extractOgTags(html = "", targetUrl = "") {
  const pickMeta = (prop) => {
    const r1 = new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]+content=["']([^"']+)["']`, "i");
    const r2 = new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${prop}["']`, "i");
    return decodeEntities((html.match(r1) || html.match(r2) || [])[1] || "").trim();
  };
  const title = pickMeta("og:title") || stripHtml(extractXmlTag(html, "title"));
  const description = pickMeta("og:description") || pickMeta("description");
  const image = pickMeta("og:image");
  return {
    url: targetUrl,
    title: deriveHeadline(title, description),
    body: description,
    image: isSafeHttpsUrl(image) ? image : "",
  };
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  const query = req.query || {};
  const isForced = query.force === "1" || Boolean(query.rss) || Boolean(query.inspectUrl);

  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    isForced ? "no-store" : "public, s-maxage=900, stale-while-revalidate=3600"
  );

  // OpenGraph inspector for Admin Quick Publisher
  if (query.inspectUrl) {
    if (!isSafeHttpsUrl(query.inspectUrl)) {
      res.statusCode = 400;
      res.end(JSON.stringify({ ok: false, error: "Invalid HTTPS URL" }));
      return;
    }
    try {
      const html = await fetchWithTimeout(query.inspectUrl, 5500);
      const og = extractOgTags(html, query.inspectUrl);
      res.statusCode = 200;
      res.end(JSON.stringify({ ok: true, og }));
    } catch (err) {
      res.statusCode = 200;
      res.end(
        JSON.stringify({
          ok: false,
          error: "تعذر سحب المعاينة تلقائياً من الرابط (قد يتطلب الجروب تسجيل دخول). يمكنك لصق النص والصورة يدوياً.",
          detail: err.message,
        })
      );
    }
    return;
  }

  let baseFeed = {
    groupUrl: DEFAULT_GROUP_URL,
    groupName: "جروب مدرسة بني مزار الثانوية بنين الرسمي (alsanay2014)",
    rssFeedUrl: "",
    syncIntervalMinutes: 15,
    posts: [],
    ...BUNDLED_FEED,
  };

  try {
    const rawFile = fs.readFileSync(FEED_PATH, "utf8");
    baseFeed = { ...baseFeed, ...JSON.parse(rawFile) };
  } catch {
    // Keep bundled feed defaults
  }

  let livePosts = [];
  let syncSource = "official_store";
  let syncWarning = null;

  const graphToken = process.env.FB_GRAPH_TOKEN;
  const graphTarget = process.env.FB_TARGET_ID;
  const rssCandidate = (query.rss || process.env.FB_RSS_URL || baseFeed.rssFeedUrl || "").trim();

  if (graphToken && graphTarget) {
    try {
      const graphItems = await fetchMetaGraphPosts(graphTarget, graphToken);
      if (graphItems.length > 0) {
        livePosts = graphItems;
        syncSource = "meta_graph_live";
      }
    } catch (err) {
      syncWarning = `Meta Graph fallback: ${err.message}`;
    }
  }

  if (livePosts.length === 0 && rssCandidate && isSafeHttpsUrl(rssCandidate)) {
    try {
      const rawBody = await fetchWithTimeout(rssCandidate, 7000);
      const trimmed = rawBody.trim();
      if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
        livePosts = parseJsonFeed(JSON.parse(trimmed));
      } else {
        livePosts = parseRssOrAtomXml(trimmed);
      }
      if (livePosts.length > 0) {
        syncSource = "rss_live";
      }
    } catch (err) {
      syncWarning = `RSS sync fallback: ${err.message}`;
    }
  }

  // Merge live posts with verified official store posts (newest first)
  const mergedMap = new Map();
  for (const post of [...livePosts, ...(baseFeed.posts || [])]) {
    if (!post || !post.title) continue;
    const key = post.permalink && post.permalink !== DEFAULT_GROUP_URL ? post.permalink : post.id || post.title;
    if (!mergedMap.has(key)) mergedMap.set(key, post);
  }

  const sortedPosts = Array.from(mergedMap.values()).sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  const latestPost = sortedPosts[0] || null;
  const archivePosts = sortedPosts.slice(1);

  res.statusCode = 200;
  res.end(
    JSON.stringify({
      ok: true,
      serverTime: new Date().toISOString(),
      syncIntervalMinutes: baseFeed.syncIntervalMinutes || 15,
      syncSource,
      hasLiveFeedConfigured: Boolean((graphToken && graphTarget) || (rssCandidate && isSafeHttpsUrl(rssCandidate))),
      syncWarning,
      groupUrl: baseFeed.groupUrl || DEFAULT_GROUP_URL,
      groupName: baseFeed.groupName,
      latestPost,
      archivePosts,
      totalCount: sortedPosts.length,
    })
  );
};
