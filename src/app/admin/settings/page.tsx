
"use client";

import { useEffect, useState } from "react";
import {
  Save,
  Store,
  ShieldCheck,
  Loader2,
  CheckCircle,
} from "lucide-react";

type RestaurantSettings = {
  restaurantName: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  openingHours: string;
};

type AdministrationSettings = {
  allowCustomerRegister: boolean;
  requireLoginToOrder: boolean;
  maintenanceMode: boolean;
  contactEmail: string;
};

const initialRestaurant: RestaurantSettings = {
  restaurantName: "GoldenPlate",
  description: "Premium Restaurant",
  phone: "",
  email: "",
  address: "",
  openingHours: "Monday - Sunday, 10:00 AM - 11:00 PM",
};

const initialAdministration: AdministrationSettings = {
  allowCustomerRegister: true,
  requireLoginToOrder: true,
  maintenanceMode: false,
  contactEmail: "",
};

export default function AdminSettingsPage() {
  const [restaurant, setRestaurant] =
    useState<RestaurantSettings>(initialRestaurant);

  const [administration, setAdministration] =
    useState<AdministrationSettings>(initialAdministration);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadSettings() {
      try {
        const response = await fetch("/api/admin/settings", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Unable to load settings");
        }

        setRestaurant(data.restaurant);
        setAdministration(data.administration);
      } catch (error) {
        setMessage(
          error instanceof Error ? error.message : "Unable to load settings"
        );
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  async function saveSettings() {
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          restaurant,
          administration,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to save settings");
      }

      setMessage("All settings saved successfully!");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  }

  function updateRestaurant(
    field: keyof RestaurantSettings,
    value: string
  ) {
    setRestaurant((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function updateAdministration(
    field: keyof AdministrationSettings,
    value: boolean | string
  ) {
    setAdministration((current) => ({
      ...current,
      [field]: value,
    }));
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#101010] text-[#D4AF37]">
        <Loader2 className="animate-spin" size={32} />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#101010] p-6 text-[#F5F1E8] md:p-12">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm tracking-widest text-[#D4AF37]">
          GOLDENPLATE MANAGEMENT
        </p>

        <h1 className="mt-3 text-3xl font-bold">
          Administration Settings
        </h1>

        <p className="mt-2 text-gray-400">
          Manage restaurant information and administration preferences.
        </p>

        {message && (
          <div className="mt-6 rounded-xl border border-[#D4AF37]/30 bg-[#1B1B1B] p-4 text-sm text-[#D4AF37]">
            {message}
          </div>
        )}

        <section className="mt-10 rounded-2xl border border-white/10 bg-[#1B1B1B] p-6 md:p-8">
          <div className="mb-8 flex items-center gap-3">
            <Store className="text-[#D4AF37]" size={28} />
            <div>
              <h2 className="text-xl font-bold">Restaurant Information</h2>
              <p className="text-sm text-gray-400">
                Update your restaurant details.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {[
              { label: "Restaurant Name", field: "restaurantName" },
              { label: "Phone Number", field: "phone" },
              { label: "Email Address", field: "email" },
              { label: "Opening Hours", field: "openingHours" },
            ].map((item) => (
              <label key={item.field} className="block">
                <span className="mb-2 block text-sm text-gray-400">
                  {item.label}
                </span>
                <input
                  value={restaurant[item.field as keyof RestaurantSettings]}
                  onChange={(event) =>
                    updateRestaurant(
                      item.field as keyof RestaurantSettings,
                      event.target.value
                    )
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#101010] px-4 py-3 outline-none focus:border-[#D4AF37]"
                />
              </label>
            ))}

            <label className="block md:col-span-2">
              <span className="mb-2 block text-sm text-gray-400">
                Description
              </span>
              <textarea
                value={restaurant.description}
                onChange={(event) =>
                  updateRestaurant("description", event.target.value)
                }
                rows={3}
                className="w-full rounded-lg border border-white/10 bg-[#101010] px-4 py-3 outline-none focus:border-[#D4AF37]"
              />
            </label>

            <label className="block md:col-span-2">
              <span className="mb-2 block text-sm text-gray-400">
                Restaurant Address
              </span>
              <textarea
                value={restaurant.address}
                onChange={(event) =>
                  updateRestaurant("address", event.target.value)
                }
                rows={3}
                className="w-full rounded-lg border border-white/10 bg-[#101010] px-4 py-3 outline-none focus:border-[#D4AF37]"
              />
            </label>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-white/10 bg-[#1B1B1B] p-6 md:p-8">
          <div className="mb-8 flex items-center gap-3">
            <ShieldCheck className="text-[#D4AF37]" size={28} />
            <div>
              <h2 className="text-xl font-bold">Administration</h2>
              <p className="text-sm text-gray-400">
                Manage website configuration.
              </p>
            </div>
          </div>

          <label className="mb-6 block">
            <span className="mb-2 block text-sm text-gray-400">
              Administration Contact Email
            </span>
            <input
              type="email"
              value={administration.contactEmail}
              onChange={(event) =>
                updateAdministration("contactEmail", event.target.value)
              }
              className="w-full rounded-lg border border-white/10 bg-[#101010] px-4 py-3 outline-none focus:border-[#D4AF37]"
            />
          </label>

          {[
            {
              label: "Allow Customer Registration",
              description: "Allow new customers to create accounts.",
              field: "allowCustomerRegister",
            },
            {
              label: "Require Login to Order",
              description: "Require customers to log in before ordering.",
              field: "requireLoginToOrder",
            },
            {
              label: "Maintenance Mode",
              description: "Mark the website as under maintenance.",
              field: "maintenanceMode",
            },
          ].map((item) => {
            const field =
              item.field as keyof AdministrationSettings;

            return (
              <div
                key={item.field}
                className="flex items-center justify-between gap-4 border-t border-white/10 py-5"
              >
                <div>
                  <p className="font-medium">{item.label}</p>
                  <p className="mt-1 text-sm text-gray-500">
                    {item.description}
                  </p>
                </div>

                <input
                  type="checkbox"
                  checked={administration[field] as boolean}
                  onChange={(event) =>
                    updateAdministration(field, event.target.checked)
                  }
                  className="h-5 w-5 accent-[#D4AF37]"
                />
              </div>
            );
          })}
        </section>

        <button
          onClick={saveSettings}
          disabled={saving}
          className="mt-8 flex items-center justify-center gap-3 rounded-xl bg-[#D4AF37] px-8 py-4 font-bold text-black transition hover:bg-[#E6C65C] disabled:opacity-50"
        >
          {saving ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <Save size={20} />
          )}
          {saving ? "Saving..." : "Save All Settings"}
        </button>
      </div>
    </main>
  );
}
