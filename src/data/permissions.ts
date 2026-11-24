/** Permission catalogue and built-in roles, from the original project's shared/permissions.ts. */
export const PERMISSION_GROUPS = [
  { module: "inquiries", label: "Inquiries & quotations", actions: [["view", "View inquiries and calendar"], ["edit", "Add phone orders, update status, notes and quotations"], ["export", "Export inquiries to CSV"]] },
  { module: "invoices", label: "Invoices & payments", actions: [["view", "View invoices"], ["edit", "Create and edit invoices"], ["payments", "Record payments"], ["void", "Void invoices and remove payments"]] },
  { module: "chat", label: "Live chat", actions: [["view", "Read conversations"], ["reply", "Reply, close and reopen"], ["delete", "Delete conversations"]] },
  { module: "menu", label: "Menu", actions: [["view", "View dishes and categories"], ["edit", "Add and edit dishes, prices and photos"], ["delete", "Delete dishes and categories"]] },
  { module: "content", label: "Website content", actions: [["view", "View website content"], ["edit", "Add and edit website content"], ["delete", "Delete website content"]] },
  { module: "reports", label: "Business figures", actions: [["finance", "See revenue, billed, collected and outstanding"]] },
  { module: "settings", label: "Settings", actions: [["view", "View settings"], ["edit", "Change settings"]] },
  { module: "team", label: "Team & roles", actions: [["view", "See team members"], ["manage", "Add members, change roles and passwords"]] },
  { module: "backup", label: "Backup", actions: [["download", "Download a full backup"]] },
  { module: "audit", label: "Activity log", actions: [["view", "See the activity log"]] },
] as const;

export const ALL_PERMISSIONS: string[] = PERMISSION_GROUPS.flatMap((g) => g.actions.map(([a]) => `${g.module}.${a}`));

export interface RoleDef {
  key: string;
  name: string;
  description: string;
  permissions: string[];
}

const VIEW_ALL = ["inquiries.view", "invoices.view", "chat.view", "menu.view", "content.view", "settings.view", "team.view"];

export const BUILT_IN_ROLES: RoleDef[] = [
  { key: "owner", name: "Owner", description: "Full access to everything, including team, roles and backups.", permissions: ALL_PERMISSIONS },
  {
    key: "manager",
    name: "Manager",
    description: "Runs day-to-day work: inquiries, invoices, payments, chat, menu and website content. Cannot manage the team or void invoices.",
    permissions: [...VIEW_ALL, "inquiries.edit", "inquiries.export", "invoices.edit", "invoices.payments", "chat.reply", "menu.edit", "menu.delete", "content.edit", "content.delete", "reports.finance"],
  },
  {
    key: "sales",
    name: "Sales",
    description: "Handles customers: inquiries, phone orders, quotations, invoices, payments and chat. Can view the menu.",
    permissions: ["inquiries.view", "inquiries.edit", "invoices.view", "invoices.edit", "invoices.payments", "chat.view", "chat.reply", "menu.view", "content.view"],
  },
  {
    key: "content_editor",
    name: "Content editor",
    description: "Keeps the website up to date: dishes, photos, packages, gallery, testimonials and FAQs. No customer data.",
    permissions: ["menu.view", "menu.edit", "content.view", "content.edit"],
  },
  {
    key: "viewer",
    name: "Viewer",
    description: "Read-only access to inquiries, invoices, chat and content. Cannot change anything.",
    permissions: ["inquiries.view", "invoices.view", "chat.view", "menu.view", "content.view"],
  },
];

export const roleHas = (role: RoleDef, permission: string) => role.permissions.includes(permission);
