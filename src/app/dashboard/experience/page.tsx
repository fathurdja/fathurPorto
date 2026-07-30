"use client";

import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Loader2 } from "lucide-react";
import type { Experience } from "@/lib/types";

export default function ExperienceDashboard() {
  const [experience, setExperience] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<Experience>>({
    role: "",
    company: "",
    period: "",
    description: "",
    type: "work",
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchExperience();
  }, []);

  const fetchExperience = async () => {
    try {
      const res = await fetch("/api/experience");
      const data = await res.json();
      setExperience(data);
    } catch (error) {
      console.error("Failed to fetch experience", error);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (exp?: Experience) => {
    if (exp) {
      setEditingId(exp.id);
      setFormData(exp);
    } else {
      setEditingId(null);
      setFormData({
        role: "",
        company: "",
        period: "",
        description: "",
        type: "work",
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const url = "/api/experience";
      const method = editingId ? "PUT" : "POST";
      const payload = editingId ? { ...formData, id: editingId } : formData;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        await fetchExperience();
        closeModal();
      }
    } catch (error) {
      console.error("Failed to save experience", error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this record?")) return;

    try {
      const res = await fetch(`/api/experience?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setExperience(experience.filter((e) => e.id !== id));
      }
    } catch (error) {
      console.error("Failed to delete experience", error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-text-primary dark:text-dark-text">
            Experience & Education
          </h1>
          <p className="text-text-secondary dark:text-dark-text-secondary">
            Manage your work history and educational background
          </p>
        </div>
        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Record
        </button>
      </div>

      <div className="bg-white dark:bg-dark-card rounded-2xl border border-tertiary/30 dark:border-dark-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-background dark:bg-dark-bg border-b border-tertiary/30 dark:border-dark-border">
                <th className="p-4 font-semibold text-sm text-text-primary dark:text-dark-text">Role / Degree</th>
                <th className="p-4 font-semibold text-sm text-text-primary dark:text-dark-text">Company / Institution</th>
                <th className="p-4 font-semibold text-sm text-text-primary dark:text-dark-text">Period</th>
                <th className="p-4 font-semibold text-sm text-text-primary dark:text-dark-text">Type</th>
                <th className="p-4 font-semibold text-sm text-text-primary dark:text-dark-text text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {experience.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-text-muted">
                    No experience records found. Add one to get started.
                  </td>
                </tr>
              ) : (
                experience.map((exp) => (
                  <tr
                    key={exp.id}
                    className="border-b border-tertiary/10 dark:border-dark-border/50 hover:bg-background/50 dark:hover:bg-dark-bg/50 transition-colors"
                  >
                    <td className="p-4">
                      <div className="font-medium text-text-primary dark:text-dark-text">
                        {exp.role}
                      </div>
                      <div className="text-sm text-text-muted line-clamp-1 max-w-xs">
                        {exp.description}
                      </div>
                    </td>
                    <td className="p-4 text-sm text-text-secondary dark:text-dark-text-secondary">
                      {exp.company}
                    </td>
                    <td className="p-4 text-sm text-text-secondary dark:text-dark-text-secondary whitespace-nowrap">
                      {exp.period}
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                        exp.type === "work" 
                          ? "bg-primary/10 text-primary dark:text-secondary" 
                          : "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
                      }`}>
                        {exp.type === "work" ? "Work" : "Education"}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openModal(exp)}
                          className="p-2 rounded-xl text-primary hover:bg-primary/10 transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(exp.id)}
                          className="p-2 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-dark-card w-full max-w-lg rounded-3xl shadow-xl overflow-hidden flex flex-col">
            <div className="p-6 border-b border-tertiary/30 dark:border-dark-border">
              <h2 className="text-xl font-bold text-text-primary dark:text-dark-text">
                {editingId ? "Edit Record" : "Add New Record"}
              </h2>
            </div>

            <div className="p-6 overflow-y-auto max-h-[70vh]">
              <form id="experience-form" onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium mb-1.5">Type</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          value="work"
                          checked={formData.type === "work"}
                          onChange={(e) => setFormData({ ...formData, type: e.target.value as "work" | "education" })}
                          className="text-primary focus:ring-primary"
                        />
                        <span className="text-sm">Work Experience</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          value="education"
                          checked={formData.type === "education"}
                          onChange={(e) => setFormData({ ...formData, type: e.target.value as "work" | "education" })}
                          className="text-primary focus:ring-primary"
                        />
                        <span className="text-sm">Education</span>
                      </label>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium mb-1.5">
                      {formData.type === "work" ? "Role / Job Title" : "Degree / Major"}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
                      placeholder={formData.type === "work" ? "Senior Developer" : "Bachelor of Computer Science"}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5">
                      {formData.type === "work" ? "Company" : "Institution"}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5">Period</label>
                    <input
                      type="text"
                      required
                      value={formData.period}
                      onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
                      placeholder="e.g. 2020 - Present"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium mb-1.5">Description</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none resize-none"
                    />
                  </div>
                </div>
              </form>
            </div>

            <div className="p-6 border-t border-tertiary/30 dark:border-dark-border flex justify-end gap-3 bg-background/50 dark:bg-dark-bg/50">
              <button
                type="button"
                onClick={closeModal}
                className="px-5 py-2.5 rounded-xl font-medium text-text-secondary hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="experience-form"
                disabled={saving}
                className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors disabled:opacity-70"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                {editingId ? "Save Changes" : "Add Record"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
