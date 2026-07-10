export const roleNames = ["OWNER", "ADMIN", "BARBER"] as const;

export type RoleName = (typeof roleNames)[number];

export function isRoleName(value: string): value is RoleName {
  return roleNames.includes(value as RoleName);
}
