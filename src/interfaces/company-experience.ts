import type { Localized } from "@/i18n";
import { Role } from "./role";

export interface CompanyExperience {
  id: string;
  company: string;
  website?: string;
  logoUrl: string;
  location?: Localized<string>;
  roles: Role[];
}
