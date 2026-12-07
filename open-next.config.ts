import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

/*
 * Every page is prerendered at build time and never revalidated, so the cache is served straight
 * from Workers static assets. No R2 bucket or KV namespace is needed.
 * If you later add ISR/revalidation, switch to the R2 incremental cache (see README).
 */
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
