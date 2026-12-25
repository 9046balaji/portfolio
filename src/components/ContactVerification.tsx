"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type Turnstile = {
  render: (element: HTMLElement, options: Record<string,unknown>) => string;
  remove: (id: string) => void;
};

export default function ContactVerification({onVerify, attempt}: {onVerify:(token:string)=>void; attempt:number}) {
  const target = useRef<HTMLDivElement>(null);
  const [ready,setReady] = useState(false);
  const key = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  useEffect(() => {
    const api = (window as Window & {turnstile?:Turnstile}).turnstile;
    if (!ready || !api || !target.current || !key) return;
    const id = api.render(target.current, {sitekey:key, action:"portfolio-contact", size:"flexible", callback:onVerify, "expired-callback":()=>onVerify(""), "error-callback":()=>onVerify("")});
    return () => api.remove(id);
  },[ready,key,onVerify,attempt]);
  if (!key) return <p className="text-sm text-text-secondary">The contact form is unavailable. Please use the email link above.</p>;
  return <>
    <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="lazyOnload" onReady={()=>setReady(true)} />
    <div ref={target} />
  </>;
}
