import { useEffect, useState } from "react";
import { RotateCcw, Save } from "lucide-react";
import {
  Card,
  CardHeader,
  PageHeader,
  Toggle,
  inputClass,
  labelClass,
} from "../../components/admin/AdminUI.jsx";
import { useAdminData } from "../../context/AdminDataContext.jsx";
import { useDocumentTitle } from "../../lib/useDocumentTitle.js";

export default function AdminSettings() {
  useDocumentTitle("Admin settings");
  const { profile, preferences, updateProfile, updatePreferences, resetData } =
    useAdminData();
  const [profileDraft, setProfileDraft] = useState(profile);
  const [prefsDraft, setPrefsDraft] = useState(preferences);
  const [saved, setSaved] = useState(false);

  useEffect(() => setProfileDraft(profile), [profile]);
  useEffect(() => setPrefsDraft(preferences), [preferences]);

  const saveAll = (event) => {
    event.preventDefault();
    updateProfile(profileDraft);
    updatePreferences(prefsDraft);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  const handleReset = () => {
    if (window.confirm("Reset all demo admin data? This clears local changes in this browser.")) {
      resetData();
      setSaved(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Settings"
        title="Settings"
        description="Your profile, workspace preferences, and demo data controls."
        actions={
          saved ? (
            <span className="rounded-full bg-emerald-700/[0.08] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-800">
              Saved
            </span>
          ) : null
        }
      />

      <form onSubmit={saveAll} className="space-y-6">
        <Card>
          <CardHeader title="Profile" description="How you appear in the workspace." />
          <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
            <label className="block">
              <span className={labelClass}>Full name</span>
              <input className={inputClass} value={profileDraft.name} onChange={(e) => setProfileDraft({ ...profileDraft, name: e.target.value })} />
            </label>
            <label className="block">
              <span className={labelClass}>Email</span>
              <input type="email" className={inputClass} value={profileDraft.email} onChange={(e) => setProfileDraft({ ...profileDraft, email: e.target.value })} />
            </label>
            <label className="block">
              <span className={labelClass}>Role</span>
              <input className={inputClass} value={profileDraft.role} onChange={(e) => setProfileDraft({ ...profileDraft, role: e.target.value })} />
            </label>
            <label className="block">
              <span className={labelClass}>Phone</span>
              <input className={inputClass} value={profileDraft.phone} onChange={(e) => setProfileDraft({ ...profileDraft, phone: e.target.value })} />
            </label>
            <label className="block sm:col-span-2">
              <span className={labelClass}>Location</span>
              <input className={inputClass} value={profileDraft.location} onChange={(e) => setProfileDraft({ ...profileDraft, location: e.target.value })} />
            </label>
          </div>
        </Card>

        <div className="grid gap-6 xl:grid-cols-2">
          <Card>
            <CardHeader title="Preferences" description="Regional and display defaults." />
            <div className="grid gap-4 p-5 sm:p-6">
              <label className="block">
                <span className={labelClass}>Currency</span>
                <select className={inputClass} value={prefsDraft.currency} onChange={(e) => setPrefsDraft({ ...prefsDraft, currency: e.target.value })}>
                  <option value="USD">USD — US Dollar</option>
                  <option value="EUR">EUR — Euro</option>
                  <option value="RWF">RWF — Rwandan Franc</option>
                </select>
              </label>
              <label className="block">
                <span className={labelClass}>Timezone</span>
                <select className={inputClass} value={prefsDraft.timezone} onChange={(e) => setPrefsDraft({ ...prefsDraft, timezone: e.target.value })}>
                  <option value="Africa/Kigali">Africa/Kigali (CAT)</option>
                  <option value="Africa/Nairobi">Africa/Nairobi (EAT)</option>
                  <option value="UTC">UTC</option>
                </select>
              </label>
              <label className="block">
                <span className={labelClass}>Language</span>
                <select className={inputClass} value={prefsDraft.language} onChange={(e) => setPrefsDraft({ ...prefsDraft, language: e.target.value })}>
                  <option>English</option>
                  <option>French</option>
                  <option>Kinyarwanda</option>
                </select>
              </label>
            </div>
          </Card>

          <Card>
            <CardHeader title="Notifications" description="Choose what the workspace alerts you about." />
            <div className="divide-y divide-[#e0e0e0] px-5 sm:px-6">
              <Toggle label="Email notifications" description="Receive important updates by email." checked={prefsDraft.emailNotifications} onChange={(value) => setPrefsDraft({ ...prefsDraft, emailNotifications: value })} />
              <Toggle label="New booking alerts" description="Get notified when a reservation is created." checked={prefsDraft.bookingAlerts} onChange={(value) => setPrefsDraft({ ...prefsDraft, bookingAlerts: value })} />
              <Toggle label="Weekly digest" description="A Monday summary of performance and occupancy." checked={prefsDraft.weeklyDigest} onChange={(value) => setPrefsDraft({ ...prefsDraft, weeklyDigest: value })} />
              <Toggle label="SMS alerts" description="Urgent messages sent to your phone." checked={prefsDraft.smsAlerts} onChange={(value) => setPrefsDraft({ ...prefsDraft, smsAlerts: value })} />
              <Toggle label="Marketing emails" description="Product tips and occasional updates." checked={prefsDraft.marketingEmails} onChange={(value) => setPrefsDraft({ ...prefsDraft, marketingEmails: value })} />
            </div>
          </Card>
        </div>

        <Card className="border-rose-200/70">
          <CardHeader title="Demo data" description="Reset local admin data to the original demo state." />
          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <p className="max-w-xl text-[13px] leading-6 text-[rgb(51 51 51 / 0.6)]">
              This clears bookings, properties, guests, messages, and settings stored in this browser and restores the original demo dataset.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-rose-200 bg-rose-50 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-700 transition hover:bg-rose-100"
            >
              <RotateCcw size={14} /> Reset demo data
            </button>
          </div>
        </Card>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-[10px] bg-brand px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ffffff] transition hover:bg-clay-dark"
          >
            <Save size={14} /> Save settings
          </button>
        </div>
      </form>
    </div>
  );
}
