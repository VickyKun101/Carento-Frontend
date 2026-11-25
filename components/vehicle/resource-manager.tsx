"use client";

import { useCallback, useEffect, useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import AdminPageHeader from "@/components/admin/page-header";
import { api } from "@/lib/vehicle-api";
import { slugify } from "@/lib/slugify";

export type FieldConfig = {
  name: string;
  label: string;
  type: "text" | "textarea" | "select";
  required?: boolean;
  placeholder?: string;
  optionsFrom?: string; // list endpoint for selects, e.g. "/make"
};

// Plain data only, so server-component pages can pass it in
export type ResourceConfig = {
  title: string;
  subtitle: string;
  singular: string;
  listPath: string;
  createPath: string;
  itemPath: string; // PUT/DELETE go to `${itemPath}/${id}`
  fields: FieldConfig[];
  columns: { key: string; label: string }[];
};

type Row = Record<string, any> & { id: string };
type Option = { value: string; label: string };

const inputClass =
  "w-full rounded-lg border bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-600 dark:border-slate-700";
const cardClass =
  "rounded-xl border bg-gray-100 p-5 shadow-md dark:border-slate-700 dark:bg-card";

export default function ResourceManager({ config }: { config: ResourceConfig }) {
  const blank = Object.fromEntries(config.fields.map((f) => [f.name, ""]));

  const [items, setItems] = useState<Row[]>([]);
  const [options, setOptions] = useState<Record<string, Option[]>>({});
  const [values, setValues] = useState<Record<string, string>>(blank);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Always read from the database, so the table mirrors what is stored
  const load = useCallback(async () => {
    try {
      const selects = config.fields.filter((f) => f.type === "select" && f.optionsFrom);
      const [list, ...lookups] = await Promise.all([
        api<Row[]>(config.listPath),
        ...selects.map((f) => api<Row[]>(f.optionsFrom!)),
      ]);
      setItems(list ?? []);
      setOptions(
        Object.fromEntries(
          selects.map((f, i) => [
            f.name,
            (lookups[i] ?? []).map((o) => ({ value: o.id, label: o.name })),
          ]),
        ),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load data");
    } finally {
      setLoading(false);
    }
  }, [config]);

  useEffect(() => {
    load();
  }, [load]);

  const resetForm = () => {
    setValues(blank);
    setEditingId(null);
    setSlugTouched(false);
  };

  const setField = (name: string, value: string) => {
    if (name === "slug") setSlugTouched(true);
    setValues((prev) => {
      const next = { ...prev, [name]: value };
      // Auto-fill the slug from the name until the admin edits the slug by hand
      if (name === "name" && "slug" in prev && !slugTouched) next.slug = slugify(value);
      return next;
    });
  };

  const startEdit = (row: Row) => {
    setValues(Object.fromEntries(config.fields.map((f) => [f.name, String(row[f.name] ?? "")])));
    setEditingId(row.id);
    setSlugTouched(true);
    setError(null);
    setNotice(null);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      if (editingId) {
        await api(`${config.itemPath}/${editingId}`, { method: "PUT", body: JSON.stringify(values) });
      } else {
        await api(config.createPath, { method: "POST", body: JSON.stringify(values) });
      }
      setNotice(editingId ? `${config.singular} updated` : `${config.singular} created`);
      resetForm();
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (row: Row) => {
    if (!window.confirm(`Delete "${row.name}"? This cannot be undone.`)) return;
    setError(null);
    setNotice(null);
    try {
      await api(`${config.itemPath}/${row.id}`, { method: "DELETE" });
      if (editingId === row.id) resetForm();
      setNotice(`${config.singular} deleted`);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete");
    }
  };

  const cell = (row: Row, key: string) => {
    const isSelect = config.fields.some((f) => f.name === key && f.type === "select");
    if (isSelect) {
      return options[key]?.find((o) => o.value === row[key])?.label ?? "-";
    }
    return row[key] || "-";
  };

  return (
    <div className="flex flex-col gap-6 px-5 py-4 lg:px-8">
      <AdminPageHeader
        title={config.title}
        subtitle={config.subtitle}
        action={editingId ? resetForm : undefined}
        actionText={`Add ${config.singular}`}
      />

      {error && (
        <p role="alert" className="rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="rounded-lg bg-green-600/10 px-4 py-3 text-sm text-green-700 dark:text-green-400">
          {notice}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Form */}
        <form onSubmit={submit} className={`${cardClass} flex h-fit flex-col gap-4`}>
          <h2 className="font-semibold">
            {editingId ? `Edit ${config.singular}` : `New ${config.singular}`}
          </h2>

          {config.fields.map((f) => (
            <label key={f.name} className="flex flex-col gap-1.5 text-sm">
              <span>
                {f.label}
                {f.required && <span className="text-red-500"> *</span>}
              </span>

              {f.type === "textarea" ? (
                <textarea
                  rows={4}
                  className={inputClass}
                  value={values[f.name]}
                  placeholder={f.placeholder}
                  onChange={(e) => setField(f.name, e.target.value)}
                />
              ) : f.type === "select" ? (
                <select
                  className={`${inputClass} dark:bg-slate-800`}
                  value={values[f.name]}
                  required={f.required}
                  onChange={(e) => setField(f.name, e.target.value)}>
                  <option value="">{f.required ? `Select ${f.label.toLowerCase()}` : "None"}</option>
                  {(options[f.name] ?? []).map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  className={inputClass}
                  value={values[f.name]}
                  placeholder={f.placeholder}
                  required={f.required}
                  onChange={(e) => setField(f.name, e.target.value)}
                />
              )}
            </label>
          ))}

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-green-600 px-4 py-2.5 text-sm text-white transition-colors hover:bg-green-700 disabled:opacity-60">
              {saving ? "Saving..." : "Save changes"}
            </button>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border px-4 py-2.5 text-sm dark:border-slate-700">
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Table */}
        <div className={`${cardClass} overflow-x-auto lg:col-span-2`}>
          {loading ? (
            <p className="text-sm">Loading...</p>
          ) : items.length === 0 ? (
            <p className="text-sm">No {config.singular} records yet. Add the first one using the form.</p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b dark:border-slate-700">
                  {config.columns.map((c) => (
                    <th key={c.key} className="px-3 py-2 font-semibold">
                      {c.label}
                    </th>
                  ))}
                  <th className="px-3 py-2 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((row) => (
                  <tr key={row.id} className="border-b last:border-0 dark:border-slate-700">
                    {config.columns.map((c) => (
                      <td key={c.key} className="px-3 py-2.5">
                        {cell(row, c.key)}
                      </td>
                    ))}
                    <td className="px-3 py-2.5">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          aria-label={`Edit ${row.name}`}
                          onClick={() => startEdit(row)}
                          className="rounded-lg p-2 hover:bg-gray-200 dark:hover:bg-slate-700">
                          <FiEdit2 size={16} />
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${row.name}`}
                          onClick={() => remove(row)}
                          className="rounded-lg p-2 text-red-600 hover:bg-gray-200 dark:hover:bg-slate-700">
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
