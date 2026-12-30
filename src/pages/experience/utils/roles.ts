import type { Role } from "../../../interfaces/role";

/** Most recent role first. Dates are "YYYY-MM", so they sort as strings. */
export const byRecency = (roles: Role[]) =>
  roles.slice().sort((a, b) => b.start.localeCompare(a.start));
