"use client";

import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Loader2 } from "lucide-react";
import type { Skill } from "@/lib/types";

export default function SkillsDashboard() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<Skill>>({
    name: "",
    level: 50,
    category: "",
    icon: "code",
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      const res = await fetch("/api/skills");
      const data = await res.json();
      setSkills(data);
    } catch (error) {
      console.error("Failed to fetch skills", error);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (skill?: Skill) => {
    if (skill) {
      setEditingId(skill.id);
      setFormData(skill);
    } else {
      setEditingId(null);
      setFormData({
        name: "",
        level: 50,
        category: "",
        icon: "code",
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
      const url = "/api/skills";
      const method = editingId ? "PUT" : "POST";
      const payload = editingId ? { ...formData, id: editingId } : formData;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        await fetchSkills();
        closeModal();
      }
    } catch (error) {
      console.error("Failed to save skill", error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this skill?")) return;

    try {
      const res = await fetch(`/api/skills?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setSkills(skills.filter((s) => s.id !== id));
      }
    } catch (error) {
      console.error("Failed to delete skill", error);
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
            Skills
          </h1>
          <p className="text-text-secondary dark:text-dark-text-secondary">
            Manage your technical skills and proficiency levels
          </p>
        </div>
        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Skill
        </button>
      </div>

      <div className="bg-white dark:bg-dark-card rounded-2xl border border-tertiary/30 dark:border-dark-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-background dark:bg-dark-bg border-b border-tertiary/30 dark:border-dark-border">
                <th className="p-4 font-semibold text-sm text-text-primary dark:text-dark-text">Skill Name</th>
                <th className="p-4 font-semibold text-sm text-text-primary dark:text-dark-text">Category</th>
                <th className="p-4 font-semibold text-sm text-text-primary dark:text-dark-text">Proficiency</th>
                <th className="p-4 font-semibold text-sm text-text-primary dark:text-dark-text text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {skills.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-text-muted">
                    No skills found. Add one to get started.
                  </td>
                </tr>
              ) : (
                skills.map((skill) => (
                  <tr
                    key={skill.id}
                    className="border-b border-tertiary/10 dark:border-dark-border/50 hover:bg-background/50 dark:hover:bg-dark-bg/50 transition-colors"
                  >
                    <td className="p-4">
                      <div className="font-medium text-text-primary dark:text-dark-text flex items-center gap-2">
                        {skill.name}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-tertiary/20 text-text-secondary dark:text-dark-text-secondary">
                        {skill.category}
                      </span>
                    </td>
                    <td className="p-4 w-1/3">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 bg-background dark:bg-dark-bg rounded-full overflow-hidden border border-tertiary/20 dark:border-dark-border">
                          <div 
                            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full" 
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                        <span className="text-sm text-text-muted">{skill.level}%</span>
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openModal(skill)}
                          className="p-2 rounded-xl text-primary hover:bg-primary/10 transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(skill.id)}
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
          <div className="bg-white dark:bg-dark-card w-full max-w-md rounded-3xl shadow-xl overflow-hidden flex flex-col">
            <div className="p-6 border-b border-tertiary/30 dark:border-dark-border">
              <h2 className="text-xl font-bold text-text-primary dark:text-dark-text">
                {editingId ? "Edit Skill" : "Add New Skill"}
              </h2>
            </div>

            <div className="p-6">
              <form id="skill-form" onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Skill Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
                    placeholder="e.g. React.js"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Category</label>
                  <input
                    type="text"
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
                    placeholder="e.g. Frontend"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Icon Name (lucide-react)</label>
                  <input
                    type="text"
                    required
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
                    placeholder="e.g. code"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-sm font-medium">Proficiency Level</label>
                    <span className="text-sm font-bold text-primary dark:text-secondary">{formData.level}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) })}
                    className="w-full h-2 bg-background dark:bg-dark-bg rounded-lg appearance-none cursor-pointer accent-primary"
                  />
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
                form="skill-form"
                disabled={saving}
                className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors disabled:opacity-70"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                {editingId ? "Save Changes" : "Add Skill"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
