
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  RefreshCw,
  X,
  UtensilsCrossed,
  Search,
  Image as ImageIcon,
} from "lucide-react";

type MenuItem = {
  id: string;
  name: string;
  description: string | null;
  price: string | number;
  image: string | null;
  category: string;
  available: boolean;
};

const emptyForm = {
  name: "",
  description: "",
  price: "",
  image: "",
  category: "Main Course",
  available: true,
};

export default function AdminMenuPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState(emptyForm);

  const loadItems = useCallback(async () => {
    setLoading(true);

    try {
      const response = await fetch("/api/admin/menu", {
        cache: "no-store",
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load menu.");
      }

      setItems(result.data);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to load menu."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  function openAddForm() {
    setEditingId(null);
    setForm(emptyForm);
    setFormOpen(true);
    setMessage("");
  }

  function openEditForm(item: MenuItem) {
    setEditingId(item.id);
    setForm({
      name: item.name,
      description: item.description || "",
      price: String(item.price),
      image: item.image || "",
      category: item.category,
      available: item.available,
    });
    setFormOpen(true);
    setMessage("");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/menu", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          id: editingId || undefined,
          description: form.description || null,
          image: form.image || "",
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to save menu item.");
      }

      setFormOpen(false);
      setForm(emptyForm);
      setEditingId(null);
      setMessage(
        editingId
          ? "Menu item updated successfully."
          : "New menu item added successfully."
      );

      await loadItems();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item: MenuItem) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.name}"?`
    );

    if (!confirmed) return;

    setMessage("");

    try {
      const response = await fetch("/api/admin/menu", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to delete item.");
      }

      setMessage("Menu item deleted successfully.");
      await loadItems();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to delete item."
      );
    }
  }

  async function toggleAvailability(item: MenuItem) {
    try {
      const response = await fetch("/api/admin/menu", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: item.id,
          name: item.name,
          description: item.description,
          price: Number(item.price),
          image: item.image || "",
          category: item.category,
          available: !item.available,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to update availability.");
      }

      setItems((current) =>
        current.map((entry) =>
          entry.id === item.id
            ? { ...entry, available: !entry.available }
            : entry
        )
      );
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Update failed."
      );
    }
  }

  const filteredItems = items.filter((item) =>
    `${item.name} ${item.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-[#101010] px-4 py-8 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
              GoldenPlate Administration
            </p>
            <h1 className="text-3xl font-bold sm:text-4xl">
              Menu Management
            </h1>
            <p className="mt-2 text-sm text-gray-400">
              Add, edit and manage your restaurant menu.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={loadItems}
              className="flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 px-4 py-3 text-sm hover:bg-[#D4AF37]/10"
            >
              <RefreshCw size={17} />
              Refresh
            </button>

            <button
              onClick={openAddForm}
              className="flex items-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-3 text-sm font-bold text-black hover:bg-[#e7c65b]"
            >
              <Plus size={18} />
              Add Item
            </button>
          </div>
        </div>

        {message && (
          <div className="mb-5 rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/10 p-4 text-sm text-[#E6C75A]">
            {message}
          </div>
        )}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#181818] p-5">
            <p className="text-sm text-gray-400">Total Items</p>
            <p className="mt-2 text-3xl font-bold">{items.length}</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#181818] p-5">
            <p className="text-sm text-gray-400">Available</p>
            <p className="mt-2 text-3xl font-bold text-green-400">
              {items.filter((item) => item.available).length}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#181818] p-5">
            <p className="text-sm text-gray-400">Unavailable</p>
            <p className="mt-2 text-3xl font-bold text-red-400">
              {items.filter((item) => !item.available).length}
            </p>
          </div>
        </div>

        <div className="mb-6 flex items-center gap-3 rounded-xl border border-white/10 bg-[#181818] px-4">
          <Search size={19} className="text-gray-500" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search food or category..."
            className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-gray-500"
          />
        </div>

        {loading ? (
          <div className="py-20 text-center text-gray-400">
            Loading menu items...
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-[#181818] py-20 text-center">
            <UtensilsCrossed
              size={40}
              className="mx-auto mb-4 text-[#D4AF37]"
            />
            <p className="text-gray-300">No menu items found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#181818]">
            <table className="w-full min-w-[850px] text-left">
              <thead className="border-b border-white/10 bg-[#202020] text-xs uppercase text-gray-400">
                <tr>
                  <th className="p-4">Food Item</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Availability</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredItems.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-white/5 hover:bg-white/[0.03]"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-14 w-14 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#292929]">
                            <ImageIcon className="text-gray-500" />
                          </div>
                        )}

                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="mt-1 max-w-xs truncate text-xs text-gray-500">
                            {item.description || "No description"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4 text-sm text-gray-300">
                      {item.category}
                    </td>

                    <td className="p-4 font-semibold text-[#D4AF37]">
                      Rs. {Number(item.price).toLocaleString("en-PK")}
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() => toggleAvailability(item)}
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          item.available
                            ? "bg-green-500/10 text-green-400"
                            : "bg-red-500/10 text-red-400"
                        }`}
                      >
                        {item.available ? "Available" : "Unavailable"}
                      </button>
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditForm(item)}
                          aria-label={`Edit ${item.name}`}
                          className="rounded-lg border border-[#D4AF37]/30 p-2 text-[#D4AF37] hover:bg-[#D4AF37]/10"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(item)}
                          aria-label={`Delete ${item.name}`}
                          className="rounded-lg border border-red-500/30 p-2 text-red-400 hover:bg-red-500/10"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {formOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4">
            <div className="my-auto w-full max-w-xl rounded-2xl border border-[#D4AF37]/30 bg-[#181818] p-6 shadow-2xl">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold">
                  {editingId ? "Edit Menu Item" : "Add New Menu Item"}
                </h2>

                <button
                  onClick={() => setFormOpen(false)}
                  className="rounded-lg p-2 text-gray-400 hover:bg-white/10"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Food Name
                  </label>
                  <input
                    required
                    minLength={2}
                    maxLength={100}
                    value={form.name}
                    onChange={(event) =>
                      setForm({ ...form, name: event.target.value })
                    }
                    placeholder="Classic Beef Burger"
                    className="w-full rounded-lg border border-white/10 bg-[#101010] p-3 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Description
                  </label>
                  <textarea
                    maxLength={500}
                    value={form.description}
                    onChange={(event) =>
                      setForm({ ...form, description: event.target.value })
                    }
                    placeholder="Describe your food item..."
                    rows={3}
                    className="w-full rounded-lg border border-white/10 bg-[#101010] p-3 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm text-gray-300">
                      Price (PKR)
                    </label>
                    <input
                      required
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={form.price}
                      onChange={(event) =>
                        setForm({ ...form, price: event.target.value })
                      }
                      placeholder="1500"
                      className="w-full rounded-lg border border-white/10 bg-[#101010] p-3 outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm text-gray-300">
                      Category
                    </label>
                    <input
                      required
                      minLength={2}
                      maxLength={50}
                      value={form.category}
                      onChange={(event) =>
                        setForm({ ...form, category: event.target.value })
                      }
                      placeholder="Main Course"
                      className="w-full rounded-lg border border-white/10 bg-[#101010] p-3 outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Food Image URL
                  </label>
                  <input
                    type="url"
                    value={form.image}
                    onChange={(event) =>
                      setForm({ ...form, image: event.target.value })
                    }
                    placeholder="https://images.unsplash.com/..."
                    className="w-full rounded-lg border border-white/10 bg-[#101010] p-3 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <label className="flex items-center gap-3 text-sm text-gray-300">
                  <input
                    type="checkbox"
                    checked={form.available}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        available: event.target.checked,
                      })
                    }
                    className="h-4 w-4 accent-[#D4AF37]"
                  />
                  Available for customers
                </label>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full rounded-lg bg-[#D4AF37] py-3 font-bold text-black hover:bg-[#e7c65b] disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Save Changes"
                      : "Add Menu Item"}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
