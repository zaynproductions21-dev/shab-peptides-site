import { headers } from "next/headers";

/**
 * Proves to PublishOS that this request comes from our own Vercel project.
 * Vercel signs a short-lived token for each request and PublishOS checks the
 * signature, so there is no shared secret to store or change.
 */
export async function publishosAuth(): Promise<Record<string, string>> {
  const token = (await headers()).get("x-vercel-oidc-token") || process.env.VERCEL_OIDC_TOKEN;
  return token ? { Authorization: `Bearer ${token}` } : {};
}
