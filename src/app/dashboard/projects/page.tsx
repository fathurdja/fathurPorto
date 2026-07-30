"use client";

import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Loader2, Link as LinkIcon } from "lucide-react";
import { Github } from "@/components/ui/SocialIcons";
import type { Project } from "@/lib/types";

export default function ProjectsDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<Project>>({
    title: "",
    description: "",
    techStack: [],
    image: "",
    link: "",
    repo: "",
    featured: false,
    category: "",
  });

  const [techInput, setTechInput] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      setProjects(data);
    } catch (error) {
      console.error("Failed to fetch projects", error);
    } finally {
      setLoading(false);
    }
  };

  const openModal = (project?: Project) => {
    if (project) {
      setEditingId(project.id);
      setFormData(project);
    } else {
      setEditingId(null);
      setFormData({
        title: "",
        description: "",
        techStack: [],
        image: "",
        link: "",
        repo: "",
        featured: false,
        category: "",
      });
    }
    setTechInput("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleTechAdd = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && techInput.trim()) {
      e.preventDefault();
      setFormData((prev) => ({
        ...prev,
        techStack: [...(prev.techStack || []), techInput.trim()],
      }));
      setTechInput("");
    }
  };

  const removeTech = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      techStack: prev.techStack?.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const url = "/api/projects";
      const method = editingId ? "PUT" : "POST";
      const payload = editingId ? { ...formData, id: editingId } : formData;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        await fetchProjects();
        closeModal();
      }
    } catch (error) {
      console.error("Failed to save project", error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;

    try {
      const res = await fetch(`/api/projects?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setProjects(projects.filter((p) => p.id !== id));
      }
    } catch (error) {
      console.error("Failed to delete project", error);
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
            Projects
          </h1>
          <p className="text-text-secondary dark:text-dark-text-secondary">
            Manage your portfolio projects
          </p>
        </div>
        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </div>

      <div className="bg-white dark:bg-dark-card rounded-2xl border border-tertiary/30 dark:border-dark-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-background dark:bg-dark-bg border-b border-tertiary/30 dark:border-dark-border">
                <th className="p-4 font-semibold text-sm text-text-primary dark:text-dark-text">Project</th>
                <th className="p-4 font-semibold text-sm text-text-primary dark:text-dark-text">Category</th>
                <th className="p-4 font-semibold text-sm text-text-primary dark:text-dark-text">Status</th>
                <th className="p-4 font-semibold text-sm text-text-primary dark:text-dark-text">Links</th>
                <th className="p-4 font-semibold text-sm text-text-primary dark:text-dark-text text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-text-muted">
                    No projects found. Add one to get started.
                  </td>
                </tr>
              ) : (
                projects.map((project) => (
                  <tr
                    key={project.id}
                    className="border-b border-tertiary/10 dark:border-dark-border/50 hover:bg-background/50 dark:hover:bg-dark-bg/50 transition-colors"
                  >
                    <td className="p-4">
                      <div className="font-medium text-text-primary dark:text-dark-text">
                        {project.title}
                      </div>
                      <div className="text-sm text-text-muted line-clamp-1 max-w-xs">
                        {project.description}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-tertiary/20 text-text-secondary dark:text-dark-text-secondary">
                        {project.category}
                      </span>
                    </td>
                    <td className="p-4">
                      {project.featured ? (
                        <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-500">
                          Featured
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300">
                          Standard
                        </span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg text-text-muted hover:text-primary bg-background dark:bg-dark-bg hover:bg-primary/10 transition-colors"
                          >
                            <LinkIcon className="w-4 h-4" />
                          </a>
                        )}
                        {project.repo && (
                          <a
                            href={project.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg text-text-muted hover:text-primary bg-background dark:bg-dark-bg hover:bg-primary/10 transition-colors"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openModal(project)}
                          className="p-2 rounded-xl text-primary hover:bg-primary/10 transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(project.id)}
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
          <div className="bg-white dark:bg-dark-card w-full max-w-2xl rounded-3xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-tertiary/30 dark:border-dark-border">
              <h2 className="text-xl font-bold text-text-primary dark:text-dark-text">
                {editingId ? "Edit Project" : "Add New Project"}
              </h2>
            </div>

            <div className="p-6 overflow-y-auto flex-1">
              <form id="project-form" onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Title</label>
                    <input
                      type="text"
                      required
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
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
                      placeholder="e.g. Web App"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Description</label>
                  <textarea
                    required
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">Image URL</label>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
                    placeholder="/images/projects/name.jpg"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Live Link (Optional)</label>
                    <input
                      type="url"
                      value={formData.link}
                      onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
                      placeholder="https://..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Repository URL (Optional)</label>
                    <input
                      type="url"
                      value={formData.repo}
                      onChange={(e) => setFormData({ ...formData, repo: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 focus:ring-2 focus:ring-primary/50 outline-none"
                      placeholder="https://github.com/..."
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">
                    Tech Stack (Press Enter to add)
                  </label>
                  <div className="p-2 rounded-xl bg-background dark:bg-dark-bg border border-tertiary/30 min-h-[46px] flex flex-wrap gap-2 focus-within:ring-2 focus-within:ring-primary/50">
                    {formData.techStack?.map((tech, i) => (
                      <span
                        key={i}
                        className="flex items-center gap-1 px-2.5 py-1 bg-white dark:bg-dark-card rounded-lg text-xs font-medium border border-tertiary/50"
                      >
                        {tech}
                        <button
                          type="button"
                          onClick={() => removeTech(i)}
                          className="text-text-muted hover:text-red-500"
                        >
                          &times;
                        </button>
                      </span>
                    ))}
                    <input
                      type="text"
                      value={techInput}
                      onChange={(e) => setTechInput(e.target.value)}
                      onKeyDown={handleTechAdd}
                      className="flex-1 min-w-[120px] bg-transparent outline-none text-sm px-1"
                      placeholder="Add tech..."
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-4 h-4 text-primary rounded border-tertiary focus:ring-primary"
                  />
                  <label htmlFor="featured" className="text-sm font-medium">
                    Feature this project on the homepage
                  </label>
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
                form="project-form"
                disabled={saving}
                className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors disabled:opacity-70"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                {editingId ? "Save Changes" : "Add Project"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
