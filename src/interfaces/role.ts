import React from "react";
import type { Localized } from "@/i18n";

export interface Role {
  id: string;
  title: Localized<string>;
  start: string;
  end?: string;
  description: Localized<(string | React.ReactNode)[]>;
  stack?: string[];
}
