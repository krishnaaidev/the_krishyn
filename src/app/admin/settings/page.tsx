"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useAdminAuth } from "@/components/admin/AdminAuthProvider";
import { DEFAULT_SITE_SETTINGS } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/FormControls";
import { Save, Loader2 } from "lucide-react";
import type { SiteSettings } from "@/types";

export default function AdminSettingsPage() {
  const { authFetch } = useAdminAuth();
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    authFetch("/api/admin/crud/siteSettings")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const main = data?.items?.find((d: { id: string }) => d.id === "main");
        if (main) {
          setSettings({
            ...DEFAULT_SITE_SETTINGS,
            ...main,
            socialLinks: {
              ...DEFAULT_SITE_SETTINGS.socialLinks,
              ...(main.socialLinks || {}),
            },
            founderInformation: {
              ...DEFAULT_SITE_SETTINGS.founderInformation,
              ...(main.founderInformation || {}),
            },
            homepageContent: {
              ...DEFAULT_SITE_SETTINGS.homepageContent,
              ...(main.homepageContent || {}),
            },
            SEOSettings: {
              ...DEFAULT_SITE_SETTINGS.SEOSettings,
              ...(main.SEOSettings || {}),
            },
          });
        }
      });
  }, [authFetch]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg(null);
    try {
      const res = await authFetch("/api/admin/crud/siteSettings", {
        method: "PATCH",
        body: JSON.stringify({ id: "main", ...settings }),
      });
      if (res.ok) setSavedMsg("Site settings saved to Firestore.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="Site Settings"
      description="Configure agency identity, social links, founder bio, homepage copy, and SEO."
    >
      <form onSubmit={handleSave} className="space-y-8 max-w-4xl">
        {savedMsg && (
          <div className="rounded-xl bg-[#C5F467]/15 px-4 py-3 text-sm text-[#C5F467]">
            {savedMsg}
          </div>
        )}

        {/* Agency & Socials */}
        <section className="space-y-4 rounded-2xl border border-current/10 bg-[#171719]/60 p-6">
          <h2 className="font-display text-lg font-semibold">
            Agency &amp; Contact
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              placeholder="Agency Name"
              value={settings.agencyName}
              onChange={(e) =>
                setSettings({ ...settings, agencyName: e.target.value })
              }
            />
            <Input
              placeholder="Tagline"
              value={settings.tagline}
              onChange={(e) =>
                setSettings({ ...settings, tagline: e.target.value })
              }
            />
            <Input
              placeholder="Contact Email"
              value={settings.contactEmail}
              onChange={(e) =>
                setSettings({ ...settings, contactEmail: e.target.value })
              }
            />
            <Input
              placeholder="Instagram URL"
              value={settings.socialLinks.instagram}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socialLinks: {
                    ...settings.socialLinks,
                    instagram: e.target.value,
                  },
                })
              }
            />
            <Input
              placeholder="YouTube URL"
              value={settings.socialLinks.youtube}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socialLinks: {
                    ...settings.socialLinks,
                    youtube: e.target.value,
                  },
                })
              }
            />
            <Input
              placeholder="LinkedIn URL"
              value={settings.socialLinks.linkedin}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socialLinks: {
                    ...settings.socialLinks,
                    linkedin: e.target.value,
                  },
                })
              }
            />
            <Input
              placeholder="GitHub URL"
              value={settings.socialLinks.github}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  socialLinks: {
                    ...settings.socialLinks,
                    github: e.target.value,
                  },
                })
              }
            />
          </div>
        </section>

        {/* Homepage Content */}
        <section className="space-y-4 rounded-2xl border border-current/10 bg-[#171719]/60 p-6">
          <h2 className="font-display text-lg font-semibold">
            Homepage Content
          </h2>
          <Input
            placeholder="Hero Title"
            value={settings.homepageContent.heroTitle}
            onChange={(e) =>
              setSettings({
                ...settings,
                homepageContent: {
                  ...settings.homepageContent,
                  heroTitle: e.target.value,
                },
              })
            }
          />
          <Input
            placeholder="Hero Subtitle"
            value={settings.homepageContent.heroSubtitle}
            onChange={(e) =>
              setSettings({
                ...settings,
                homepageContent: {
                  ...settings.homepageContent,
                  heroSubtitle: e.target.value,
                },
              })
            }
          />
          <Input
            placeholder="Introduction Heading"
            value={settings.homepageContent.introHeading}
            onChange={(e) =>
              setSettings({
                ...settings,
                homepageContent: {
                  ...settings.homepageContent,
                  introHeading: e.target.value,
                },
              })
            }
          />
          <Textarea
            rows={3}
            placeholder="Introduction Body"
            value={settings.homepageContent.introBody}
            onChange={(e) =>
              setSettings({
                ...settings,
                homepageContent: {
                  ...settings.homepageContent,
                  introBody: e.target.value,
                },
              })
            }
          />
        </section>

        {/* Founder Information */}
        <section className="space-y-4 rounded-2xl border border-current/10 bg-[#171719]/60 p-6">
          <h2 className="font-display text-lg font-semibold">
            Founder Information
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              placeholder="Founder Name"
              value={settings.founderInformation.name}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  founderInformation: {
                    ...settings.founderInformation,
                    name: e.target.value,
                  },
                })
              }
            />
            <Input
              placeholder="Founder Role"
              value={settings.founderInformation.role}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  founderInformation: {
                    ...settings.founderInformation,
                    role: e.target.value,
                  },
                })
              }
            />
          </div>
          <Textarea
            rows={3}
            placeholder="Founder Bio"
            value={settings.founderInformation.bio}
            onChange={(e) =>
              setSettings({
                ...settings,
                founderInformation: {
                  ...settings.founderInformation,
                  bio: e.target.value,
                },
              })
            }
          />
        </section>

        {/* SEO */}
        <section className="space-y-4 rounded-2xl border border-current/10 bg-[#171719]/60 p-6">
          <h2 className="font-display text-lg font-semibold">SEO Metadata</h2>
          <Input
            placeholder="Site Title"
            value={settings.SEOSettings.siteTitle}
            onChange={(e) =>
              setSettings({
                ...settings,
                SEOSettings: {
                  ...settings.SEOSettings,
                  siteTitle: e.target.value,
                },
              })
            }
          />
          <Textarea
            rows={2}
            placeholder="Site Description"
            value={settings.SEOSettings.siteDescription}
            onChange={(e) =>
              setSettings({
                ...settings,
                SEOSettings: {
                  ...settings.SEOSettings,
                  siteDescription: e.target.value,
                },
              })
            }
          />
        </section>

        <Button type="submit" disabled={saving}>
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          Save All Settings
        </Button>
      </form>
    </AdminShell>
  );
}
