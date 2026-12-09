"use client";

import type { ErrorProps } from "@/interfaces/error/Error";

import { ErrorInSiteComponent } from "@/components/errorInSite";


export default function Error({ error, reset }: ErrorProps) {
  return <ErrorInSiteComponent error={error} reset={reset} />;
}
