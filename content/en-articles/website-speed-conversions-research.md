---
title: "Does a faster website sell more? What the research actually measured"
seoTitle: "Website Speed and Conversions: What the Research Shows (2026)"
description: "A Google-commissioned Deloitte study linked a 0.1 s speed gain to 8.4% more retail conversions. What it measured, its limits, and the targets to hit."
date: 2026-12-02
category: "Performance"
---

"Speed matters" is one of those claims everyone repeats and few people check. Here is what one of the most cited studies actually measured, where its limits are, and the targets Google uses today.

## The Deloitte study: 0.1 seconds, measured on real sites

Google commissioned Deloitte to test whether mobile site speed affects revenue, using data collected in late 2019. According to the [published report](https://www2.deloitte.com/content/dam/Deloitte/ie/Documents/Consulting/Milliseconds_Make_Millions_report.pdf), the team analysed mobile site data from 37 retail, travel, luxury and lead generation brands across Europe and the US over a four-week period.

The key finding, as summarised on [web.dev](https://web.dev/case-studies/milliseconds-make-millions): a 0.1 second improvement in mobile site speed was followed by these changes.

| Type of site | What changed after a 0.1 s speed gain |
|---|---|
| Retail | Conversions up 8.4%, average order value up 9.2% |
| Travel | Conversions up 10.1% |
| Lead generation | Page views up 7% |
| Luxury | Page views up 8% |

The detail that matters: the gains only appeared when **every page in the journey** improved by 0.1 seconds, not just the home page. A fast landing page followed by a slow contact form does not count.

## What the study does not prove

Read the numbers with three limits in mind:

1. **It was commissioned by Google**, which has a clear interest in a faster web. The method is published, but it is not independent research.
2. **The sites were large brands** in Europe and the US. A small business site with fifty visitors a day will not see a measurable 8.4% from one tweak.
3. **It shows correlation over four weeks**, measured on natural speed changes. It does not tell you that any specific fix will produce any specific revenue.

What it does support is the direction: slower pages lose people at every step, and the effect shows up even at small time differences.

## The targets Google uses: Core Web Vitals

For your own site, Google publishes three measurable targets, called Core Web Vitals. According to [web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds), a page is rated on the experience of 75% of its real visits (the 75th percentile):

| Metric | What it measures | Good | Poor |
|---|---|---|---|
| Largest Contentful Paint (LCP) | How long until the main content shows | 2.5 s or less | Over 4 s |
| Interaction to Next Paint (INP) | How quickly the page responds to a tap or click | 200 ms or less | Over 500 ms |
| Cumulative Layout Shift (CLS) | How much the layout jumps while loading | 0.1 or less | Over 0.25 |

These are measured on real visitors' devices, so a page that feels fast on your office Wi-Fi can still fail on a mid-range phone on mobile data.

## How to check your own site in ten minutes

1. Open [PageSpeed Insights](https://pagespeed.web.dev/) and test your home page and your contact page. Look at the top section, "Discover what your real users are experiencing". If it says there is not enough data, your site has too few visits for field data, and the lab score below is only a rough guide.
2. In Google Search Console, open **Core Web Vitals**. It groups your pages into Good, Needs improvement and Poor, using the same thresholds as the table above.
3. Fix the biggest causes first. On small business sites, these are usually oversized images, too many third-party scripts (chat widgets, multiple tracking tags, embedded social feeds), and web fonts loaded from several sources.

## How we build for speed

On the sites we build, we start from choices that avoid the usual problems: pages are generated as static files, fonts are served from the same domain, every image has fixed dimensions so the layout does not jump, and third-party scripts are kept to the few the client actually needs. We do not quote speed scores in advance, because the result depends on your content and hosting. We do measure them before launch and send you the report.

## Sources

- Deloitte, [Milliseconds Make Millions](https://www2.deloitte.com/content/dam/Deloitte/ie/Documents/Consulting/Milliseconds_Make_Millions_report.pdf), commissioned by Google, 2020.
- web.dev, [Milliseconds make millions case study](https://web.dev/case-studies/milliseconds-make-millions).
- web.dev, [How the Core Web Vitals metrics thresholds were defined](https://web.dev/articles/defining-core-web-vitals-thresholds), last updated May 2025.
