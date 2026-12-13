"use client";

import { useEffect } from "react";

// Cuenta una visita por nota y por sesión del navegador.
export function VisitCounter({ slug }: { slug: string }) {
  useEffect(() => {
    try {
      if (sessionStorage.getItem(`visita:${slug}`)) return;
      sessionStorage.setItem(`visita:${slug}`, "1");
    } catch {}
    fetch("/api/visita", { method: "POST", body: JSON.stringify({ slug }), keepalive: true }).catch(() => {});
  }, [slug]);
  return null;
}
