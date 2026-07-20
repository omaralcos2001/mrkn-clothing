"use client";

import { type FormEvent } from "react";
import { Heart, MapPin, Package } from "lucide-react";
import { ProfileShell } from "@/components/profile/profile-shell";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Badge } from "@/components/ui/misc";
import { useStore } from "@/components/providers/store-provider";
import { mockAddresses, mockOrders, mockUser } from "@/data/account";

const EMAIL_PREFERENCES = [
  { id: "pref-drops", label: "New drops and restocks", defaultChecked: true },
  { id: "pref-community", label: "Community run invites", defaultChecked: true },
  { id: "pref-impact", label: "Impact and donation updates", defaultChecked: true },
  { id: "pref-offers", label: "Occasional offers", defaultChecked: false },
];

export default function ProfileOverviewPage() {
  const { toast, wishlist } = useStore();
  const defaultAddress = mockAddresses.find((a) => a.isDefault) ?? mockAddresses[0];

  const editToast = () => toast("Editing is disabled in this preview");

  function handlePasswordSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    toast("Password change is disabled in this preview");
  }

  const summaryCards = [
    { icon: Package, label: "Orders", value: String(mockOrders.length), detail: "All time" },
    { icon: Heart, label: "Wishlist", value: String(wishlist.length), detail: "Saved pieces" },
    { icon: MapPin, label: "Default Address", value: defaultAddress.label, detail: `${defaultAddress.city}, ${defaultAddress.province}` },
  ];

  return (
    <ProfileShell>
      {/* Greeting */}
      <div>
        <h2 className="heading-md">Hello, {mockUser.firstName}.</h2>
        <p className="mt-2 text-sm text-stone">
          Member since {mockUser.memberSince} — thank you for moving with purpose.
        </p>
      </div>

      {/* Summary cards */}
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {summaryCards.map(({ icon: Icon, label, value, detail }) => (
          <div key={label} className="border border-jet/10 p-6">
            <Icon className="h-4 w-4 text-stone" aria-hidden />
            <p className="micro-label mt-5 text-stone">{label}</p>
            <p className="mt-2 text-2xl font-medium tracking-tight">{value}</p>
            <p className="mt-1 text-xs text-stone">{detail}</p>
          </div>
        ))}
      </div>

      {/* Personal information */}
      <section className="mt-16" aria-label="Personal information">
        <p className="micro-label mb-6 text-stone">Personal Information</p>
        <div className="divide-y divide-jet/10 border border-jet/10">
          {[
            { label: "Name", value: `${mockUser.firstName} ${mockUser.lastName}` },
            { label: "Email", value: mockUser.email },
            { label: "Phone", value: mockUser.phone },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-4 px-6 py-5">
              <div className="min-w-0">
                <p className="micro-label text-stone">{row.label}</p>
                <p className="mt-1.5 truncate text-sm text-jet">{row.value}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={editToast}>
                Edit
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Addresses */}
      <section id="addresses" className="mt-16 scroll-mt-28" aria-label="Saved addresses">
        <p className="micro-label mb-6 text-stone">Addresses</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {mockAddresses.map((address) => (
            <div key={address.id} className="flex flex-col border border-jet/10 p-6">
              <div className="flex items-center gap-2">
                <Badge variant="outline">{address.label}</Badge>
                {address.isDefault && <Badge>Default</Badge>}
              </div>
              <address className="mt-5 flex-1 text-sm not-italic leading-relaxed text-stone">
                <span className="block font-medium text-jet">{address.name}</span>
                <span className="block">{address.line1}</span>
                {address.line2 && <span className="block">{address.line2}</span>}
                <span className="block">
                  {address.city}, {address.province} {address.postal}
                </span>
                <span className="block">{address.phone}</span>
              </address>
              <div className="mt-5 flex gap-2 border-t border-jet/10 pt-4">
                <Button variant="ghost" size="sm" onClick={editToast}>
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toast("Deleting is disabled in this preview")}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Settings */}
      <section id="settings" className="mt-16 scroll-mt-28" aria-label="Account settings">
        <p className="micro-label mb-6 text-stone">Settings</p>
        <div className="border border-jet/10">
          {/* Email preferences */}
          <div className="border-b border-jet/10 p-6 sm:p-8">
            <h3 className="text-sm font-medium tracking-tight">Email preferences</h3>
            <p className="mt-1 text-xs text-stone">Choose what lands in your inbox.</p>
            <div className="mt-6 space-y-4">
              {EMAIL_PREFERENCES.map((pref) => (
                <label key={pref.id} className="flex cursor-pointer items-center gap-3 text-sm text-jet">
                  <input
                    type="checkbox"
                    defaultChecked={pref.defaultChecked}
                    className="h-4 w-4 shrink-0 accent-jet"
                    onChange={() => toast("Preferences saved — design preview")}
                  />
                  {pref.label}
                </label>
              ))}
            </div>
          </div>

          {/* Password */}
          <form onSubmit={handlePasswordSubmit} className="border-b border-jet/10 p-6 sm:p-8" aria-label="Change password">
            <h3 className="text-sm font-medium tracking-tight">Change password</h3>
            <p className="mt-1 text-xs text-stone">
              Use at least 8 characters with a mix of letters and numbers.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="settings-current-password">Current Password</Label>
                <Input
                  id="settings-current-password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="bg-jet/5 border-transparent"
                />
              </div>
              <div>
                <Label htmlFor="settings-new-password">New Password</Label>
                <Input
                  id="settings-new-password"
                  type="password"
                  placeholder="••••••••"
                  autoComplete="new-password"
                  className="bg-jet/5 border-transparent"
                />
              </div>
            </div>
            <Button type="submit" variant="outline" size="sm" className="mt-6">
              Update Password
            </Button>
          </form>

          {/* Danger zone */}
          <div className="flex flex-col items-start justify-between gap-3 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="text-sm font-medium tracking-tight">Delete account</h3>
              <p className="mt-1 text-xs text-stone">
                Permanently remove your account and order history.
              </p>
            </div>
            <button
              type="button"
              onClick={() => toast("Account deletion is disabled in this preview")}
              className="link-underline text-[11px] font-medium uppercase tracking-[0.2em] text-stone hover:text-jet"
            >
              Delete my account
            </button>
          </div>
        </div>
      </section>
    </ProfileShell>
  );
}
