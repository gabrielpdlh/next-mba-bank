"use client";

import { ColumnDef } from "@tanstack/react-table";

export type Client = {
  id: string;
  nome: string;
  cpf: string;
  email: string;
  observacoes: string;
  ativo: string;
};

export const columns: ColumnDef<Client>[] = [
  {
    accessorKey: "id",
    header: "id",
  },
  {
    accessorKey: "nome",
    header: "Nome",
  },
  {
    accessorKey: "cpf",
    header: "CPF",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "ativo",
    header: "Status",
  },
];
