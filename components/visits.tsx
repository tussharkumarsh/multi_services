"use client";
import { Analytics } from "@vercel/analytics/next";

/** Counts page visits. Addresses hold what people searched, even their location, so only the page itself is sent. */
export const Visits = () => <Analytics beforeSend={(e) => ({ ...e, url: e.url.split(/[?#]/)[0] })} />;
