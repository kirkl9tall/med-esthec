"use client";
import { useEffect } from "react";
import Script from "next/script";
import { useConsent } from "@/lib/stored";

const GA_ID = "G-QMNM0FK3DV";

/** Remove the cookies Google Analytics has set on this domain. */
function deleteAnalyticsCookies() {
  const { hostname } = window.location;
  const domains = ["", `; domain=${hostname}`, `; domain=.${hostname.split(".").slice(-2).join(".")}`];
  document.cookie.split("; ").map((cookie) => cookie.split("=")[0])
    .filter((name) => name === "_ga" || name.startsWith("_ga_"))
    .forEach((name) => domains.forEach((domain) => { document.cookie = `${name}=; Max-Age=0; path=/${domain}`; }));
}

/** Loads Google Analytics only after the visitor accepts, and stops it when they change their mind. */
export default function Analytics() {
  const consent = useConsent();

  useEffect(() => {
    // Google's own off switch: a script that is already loaded sends nothing more.
    Object.assign(window, { [`ga-disable-${GA_ID}`]: consent !== "accepted" });
    // Also removes cookies from the time when Analytics loaded without asking.
    if (consent === "declined" || consent === null) deleteAnalyticsCookies();
  }, [consent]);

  if (consent !== "accepted") return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  );
}
