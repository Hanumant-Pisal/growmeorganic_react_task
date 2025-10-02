
import { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import TitleHeader from "./Header";
import type { Artwork } from "../types";

export default function ArtworkTable() {
  const [rows, setRows] = useState<Artwork[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(false);
  const rowsPerPage = 12;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://api.artic.edu/api/v1/artworks?page=${page}&limit=${rowsPerPage}`);
        const data = await res.json();
        console.log(data.data);
        
        setRows(data.data);
        setTotal(data.pagination?.total);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [page]);

  return (
    <DataTable
      value={rows}
      paginator
      lazy
      rows={rowsPerPage}
      totalRecords={total}
      first={(page - 1) * rowsPerPage}
      onPage={(e) => setPage((e.page || 0) + 1)}
      loading={loading}
      selectionMode="multiple"
      selection={selected}
      onSelectionChange={(e) => setSelected(e.value as Artwork[])}
      dataKey="id"
      className="p-datatable-sm border rounded-lg text-sm"
      rowClassName={() => "hover:bg-gray-50 even:bg-gray-50/50"}
      paginatorLeft={<span className="text-sm font-medium text-gray-700">{selected.length} of {total}</span>}
      paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink"
      paginatorClassName="[&>div]:justify-center [&>div]:gap-1.5 [&>div]:w-full [&>div]:flex [&>div]:items-center [&>div]:justify-center [&_.p-paginator-current]:absolute [&_.p-paginator-current]:left-4 [&_.p-paginator-element]:text-sm [&_.p-paginator-element]:min-w-[1.75rem] [&_.p-paginator-element]:h-7"
    >
      <Column selectionMode="multiple" style={{ width: "3rem" }} />
      <Column 
        field="title" 
        header={<TitleHeader total={total} onSelect={setSelected} />} 
        body={(rowData) => <span className="text-sm line-clamp-1">{rowData.title || '-'}</span>} 
        style={{ maxWidth: '250px', minWidth: '200px' }}
        className="truncate"
      />
      <Column field="place_of_origin" header="place_of_origin" body={(rowData) => <span className="text-sm">{rowData.place_of_origin || '-'}</span>} />
      <Column field="artist_display" header="artist_display" body={(rowData) => <span className="text-sm">{rowData.artist_display || '-'}</span>} />
      <Column field="inscriptions" header="Inscriptions" body={(rowData) => <span className="text-sm">{rowData.inscriptions || '-'}</span>} />
      <Column field="date_start" header="date_start" body={(rowData) => <span className="text-sm">{rowData.date_start || '-'}</span>} />
      <Column field="date_end" header="date_end" body={(rowData) => <span className="text-sm">{rowData.date_end || '-'}</span>} />
    </DataTable>
  );
}
