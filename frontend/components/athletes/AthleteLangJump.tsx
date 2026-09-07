"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

/** Jump to on-page German block. Static export cannot pick HTML by browser lang. */
export function AthleteLangJump() {
  const { i18n } = useTranslation();
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(i18n.language.toLowerCase().startsWith("de"));
  }, [i18n.language]);

  if (!show) {
    return null;
  }

  return (
    <p className="athlete-lang-jump">
      <a href="#deutsch">Deutsche Pläne ↓</a>
    </p>
  );
}
