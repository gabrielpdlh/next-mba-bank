import axios from "axios";
import { cookies } from "next/headers";

import { DataTable } from "./data-table";
import { columns } from "./columns";
import { redirect } from "next/navigation";
import NewClientDialog from "../_components/open-add-new-client-dialog";

export default async function DashboardPage() {
  const page = 1;
  const pageSize = 10;

  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) redirect("/login");

  const { data } = await axios.get(
    "https://aula-angular.bcorp.tec.br/api/clientes",
    {
      params: { page, pageSize },
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return (
    <div className="container mx-auto p-10 space-y-5">
      <div className="flex justify-between">
        <h2 className="text-2xl font-semibold">Listagem de Clientes</h2>
        <NewClientDialog />
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
}
