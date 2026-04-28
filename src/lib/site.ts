/**
 * Site-wide constants. Devops can override the canonical URL via the
 * `NEXT_PUBLIC_SITE_URL` env var when wiring up the Vercel deployment.
 */
const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://koh-kood-demo.example.com";

export const SITE_URL = RAW_SITE_URL.replace(/\/$/, "");

export const REPO_URL = "https://github.com/koh-kood-web-team/koh-kood-demo-web";

export const SITE_NAME = "Koh Kood — A History";
