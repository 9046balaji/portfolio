"use client";

import { useState } from "react";

export default function CopyEmailButton() {
  const [status,setStatus] = useState("");
  return <div className="text-center">
    <button type="button" className="rounded-xl border border-border bg-card-bg px-4 py-2 text-sm text-text-secondary hover:text-primary hover:border-primary/50 transition-colors" onClick={async()=>{
      try {
        await navigator.clipboard.writeText("balajikonda9046@gmail.com");
        setStatus("Email address copied.");
      } catch {setStatus("Could not copy. Please select the email address above.");}
    }}>Copy email address</button>
    <p role="status" className="mt-2 text-sm text-text-secondary">{status}</p>
  </div>;
}
