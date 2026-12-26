"use client";

import { useEffect, useState } from "react";

/** Pages are prerendered, so the year is refreshed in the browser. */
export function CurrentYear({ initial }: { initial: number }) {
  const [year, setYear] = useState(initial);

  useEffect(() => {
    const id = setTimeout(() => setYear(new Date().getFullYear()), 0);
    return () => clearTimeout(id);
  }, []);

  return <>{year}</>;
}
