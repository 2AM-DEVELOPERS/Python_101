import type { DataTableColumn } from "@/global/DataTable";

export type TableUser = {
  id: number;
  name: string;
  email: string;
  address: string | null;
};

export const DATA_TABLE_COLUMNS: DataTableColumn<TableUser>[] = [
  { label: "ID", key: "id", type: "text", sortable: true, sortValue: "id" },
  {
    label: "Name",
    key: "name",
    type: "text",
    sortable: true,
    sortValue: "name",
  },
  {
    label: "Email",
    key: "email",
    type: "text",
    sortable: true,
    sortValue: "email",
  },
  {
    label: "Address",
    key: "address",
    type: "text",
    sortable: true,
    sortValue: "address",
  },
  {
    label: "Profile",
    key: "id",
    type: "link",
    href: (row) => `/users/${row.id}`,
    linkLabel: "View",
  },
];
