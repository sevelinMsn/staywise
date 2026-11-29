"use client";

import { FormEvent, useEffect, useState } from "react";
import { createTenant, deleteTenant, fetchTenants } from "@/lib/api";
import { Tenant } from "@/lib/types";

const emptyForm = {
  name: "",
  contactEmail: "",
  phone: "",
  location: "",
  ownerName: "",
  ownerEmail: "",
  password: "tenant123",
};

export default function TenantsPage() {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function loadTenants() {
    fetchTenants()
      .then((data) => setTenants(data.tenants))
      .catch((err) => setError(err.message));
  }

  useEffect(() => {
    loadTenants();
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      await createTenant(form);
      setForm(emptyForm);
      loadTenants();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not onboard tenant.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string, name: string) {
    if (!window.confirm(`Remove ${name}? Their buildings will also be deleted.`)) {
      return;
    }

    try {
      await deleteTenant(id);
      loadTenants();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete tenant.");
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <h1 className="text-2xl font-semibold text-navy">Tenants</h1>
        <p className="mt-1 text-sm text-muted">
          Onboard a property owner. They can then sign in and list their own buildings.
        </p>
        {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
        <div className="mt-6 space-y-4">
          {tenants.map((tenant) => (
            <article key={tenant.id} className="rounded-2xl border border-line bg-white p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-navy">{tenant.name}</h2>
                  <p className="mt-1 text-sm text-muted">{tenant.location || "No location set"}</p>
                  <p className="mt-1 text-sm text-muted">
                    Login: {tenant.owner?.email || tenant.contactEmail}
                  </p>
                  <p className="mt-2 text-sm font-medium text-navy">
                    {tenant.listingCount} building{tenant.listingCount === 1 ? "" : "s"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(tenant.id, tenant.name)}
                  className="rounded-full border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600"
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="h-fit rounded-2xl border border-line bg-white p-5">
        <h2 className="text-lg font-semibold text-navy">Onboard tenant</h2>
        <label className="mt-4 block text-sm font-medium text-navy">
          Business name
          <input
            required
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          />
        </label>
        <label className="mt-3 block text-sm font-medium text-navy">
          Contact email
          <input
            required
            type="email"
            value={form.contactEmail}
            onChange={(event) => setForm({ ...form, contactEmail: event.target.value })}
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          />
        </label>
        <label className="mt-3 block text-sm font-medium text-navy">
          Location
          <input
            value={form.location}
            onChange={(event) => setForm({ ...form, location: event.target.value })}
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          />
        </label>
        <label className="mt-3 block text-sm font-medium text-navy">
          Phone
          <input
            value={form.phone}
            onChange={(event) => setForm({ ...form, phone: event.target.value })}
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          />
        </label>
        <label className="mt-3 block text-sm font-medium text-navy">
          Owner name
          <input
            required
            value={form.ownerName}
            onChange={(event) => setForm({ ...form, ownerName: event.target.value })}
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          />
        </label>
        <label className="mt-3 block text-sm font-medium text-navy">
          Owner login email
          <input
            required
            type="email"
            value={form.ownerEmail}
            onChange={(event) => setForm({ ...form, ownerEmail: event.target.value })}
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          />
        </label>
        <label className="mt-3 block text-sm font-medium text-navy">
          Temporary password
          <input
            required
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            className="mt-1 w-full rounded-xl border border-line px-3 py-2"
          />
        </label>
        <button
          type="submit"
          disabled={saving}
          className="mt-5 w-full rounded-full bg-primary py-2.5 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60"
        >
          {saving ? "Onboarding..." : "Onboard tenant"}
        </button>
      </form>
    </div>
  );
}
