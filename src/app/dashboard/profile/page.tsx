"use client";

import { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import type { Profile } from "@/lib/types";

export default function ProfileDashboard() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await fetch("/api/profile");
      const data = await res.json();
      setProfile(data);
    } catch (error) {
      console.error("Failed to fetch profile", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    
    setSaving(true);
    setMessage("");

    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });

      if (res.ok) {
        setMessage("Profile updated successfully!");
        setTimeout(() => setMessage(""), 3000);
      }
    } catch (error) {
      console.error("Failed to update profile", error);
    } finally {
      setSaving(false);
    }
  };

  const handleSocialChange = (index: number, field: string, value: string) => {
    if (!profile) return;
    const newSocials = [...profile.socials];
    newSocials[index] = { ...newSocials[index], [field]: value };
    setProfile({ ...profile, socials: newSocials });
  };

  if (loading || !profile) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-text-primary dark:text-dark-text">
          Profile Settings
        </h1>
        <p className="text-text-secondary dark:text-dark-text-secondary">
          Manage your personal information and contact details
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {message && (
          <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-sm font-medium border border-green-200 dark:border-green-800">
            {message}
          </div>
        )}

        <div className="bg-white dark:bg-dark-card rounded-2xl p-6 border border-tertiary/30 dark:border-dark-border shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-text-primary dark:text-dark-text border-b border-tertiary/20 pb-4">
            General Information
          </h2>
          
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-1.5">Full Name</label>
              <input
                type="text"
                required
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Professional Title</label>
              <input
                type="text"
                required
                value={profile.title}
                onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Bio / Description</label>
            <textarea
              required
              rows={4}
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none resize-none"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1.5">Profile Photo URL</label>
            <input
              type="text"
              value={profile.photo}
              onChange={(e) => setProfile({ ...profile, photo: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
            />
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-2xl p-6 border border-tertiary/30 dark:border-dark-border shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-text-primary dark:text-dark-text border-b border-tertiary/20 pb-4">
            Contact Details
          </h2>
          
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Phone Number</label>
              <input
                type="text"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium mb-1.5">Location</label>
              <input
                type="text"
                value={profile.location}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
              />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-2xl p-6 border border-tertiary/30 dark:border-dark-border shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-text-primary dark:text-dark-text border-b border-tertiary/20 pb-4">
            Social Links
          </h2>
          
          <div className="space-y-4">
            {profile.socials.map((social, i) => (
              <div key={i} className="grid sm:grid-cols-3 gap-4">
                <div>
                  <input
                    type="text"
                    value={social.platform}
                    onChange={(e) => handleSocialChange(i, "platform", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
                    placeholder="Platform (e.g. GitHub)"
                  />
                </div>
                <div className="sm:col-span-2">
                  <input
                    type="url"
                    value={social.url}
                    onChange={(e) => handleSocialChange(i, "url", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
                    placeholder="URL"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-8 py-3 bg-primary text-white font-medium rounded-xl hover:bg-primary-dark transition-colors disabled:opacity-70"
          >
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
