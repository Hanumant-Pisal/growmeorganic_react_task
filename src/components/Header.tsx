
import { useEffect, useState, useRef } from "react";
import type { Artwork } from "../types";

interface TitleHeaderProps {
  total: number;
  onSelect: (items: Artwork[]) => void;
}

export default function TitleHeader({ total, onSelect }: TitleHeaderProps) {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState("");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    if (open) document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  const fetchRows = async (limit: number) => {
    try {
      const res = await fetch(`https://api.artic.edu/api/v1/artworks?limit=${limit}`);
      const data = await res.json();
      return data.data || [];
    } catch (err) {
      console.error(err);
      return [];
    }
  };

  const handleCustom = async () => {
    const n = parseInt(custom, 10);
    if (!n || n <= 0) return;
    const items = await fetchRows(Math.min(n, total));
    onSelect(items);
    setOpen(false);
    setCustom("");
  };

  return (
    <div ref={box} className="relative flex items-center gap-2">
      <span className="font-semibold">Title</span>
      <button onClick={() => setOpen((v) => !v)} className="p-1.5 rounded-full hover:bg-gray-100">
        <i className={`pi pi-chevron-down text-xs ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-1 w-72 bg-white shadow-lg border rounded-md p-4 space-y-3 z-[9999]">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-medium">Select Rows</h3>
            <button onClick={() => setOpen(false)}>
              <i className="pi pi-times text-gray-400 hover:text-gray-600" />
            </button>
          </div>
          <div className="pt-3 border-t space-y-2">
            <div className="flex gap-2">
              <input
                type="number"
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
                placeholder={`Enter number`}
                className="flex-1 p-2 text-sm border w-20 rounded-md focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleCustom}
                className="px-4 py-2 text-sm bg-blue-500 text-white rounded-md hover:bg-blue-600"
              >
                Apply
              </button>
            </div>
            </div>
        </div>
      )}
    </div>
  );
}
