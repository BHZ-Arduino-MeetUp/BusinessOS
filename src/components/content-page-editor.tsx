"use client";

import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { formatDate, formatTime } from "@/lib/format";
import type { ContentPage, ContentStatus } from "@/lib/types";

const STATUS_OPTIONS: { value: ContentStatus; label: string }[] = [
  { value: "draft", label: "Rascunho" },
  { value: "in-progress", label: "Em andamento" },
  { value: "validated", label: "Validado" },
  { value: "done", label: "Concluído" },
];

const STATUS_LABEL: Record<ContentStatus, string> = Object.fromEntries(
  STATUS_OPTIONS.map((option) => [option.value, option.label])
) as Record<ContentStatus, string>;

interface ContentPageEditorProps {
  page: ContentPage;
}

/**
 * Editable form for a single content page: body (Markdown textarea) and
 * status are editable; title stays read-only (per spec, keeping "campos
 * para escrever e salvar" scoped to the content itself). Saves via
 * `PUT /api/content/[id]`.
 */
export function ContentPageEditor({ page }: ContentPageEditorProps) {
  // Snapshot of what's actually persisted on disk -- used both to detect
  // unsaved changes and to show the true "last updated" date.
  const [savedBody, setSavedBody] = useState(page.body);
  const [savedStatus, setSavedStatus] = useState<ContentStatus>(page.status);
  const [savedUpdatedAt, setSavedUpdatedAt] = useState(page.updatedAt);

  const [body, setBody] = useState(page.body);
  const [status, setStatus] = useState<ContentStatus>(page.status);

  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isDirty = body !== savedBody || status !== savedStatus;

  async function handleSave() {
    setSaving(true);
    setError(null);
    try {
      const response = await fetch(`/api/content/${page.slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          body,
          frontmatter: { status },
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(
          (data && typeof data.error === "string" && data.error) ||
            `Não foi possível salvar (HTTP ${response.status}).`
        );
      }

      const updated = (await response.json()) as ContentPage;
      setSavedBody(updated.body);
      setSavedStatus(updated.status);
      setSavedUpdatedAt(updated.updatedAt);
      setBody(updated.body);
      setStatus(updated.status);
      setSavedAt(formatTime(new Date()));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erro desconhecido ao salvar."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">
            {page.title}
          </h1>
          <p className="text-xs text-muted-foreground">
            Atualizado em {formatDate(savedUpdatedAt)}
          </p>
        </div>
        <Badge variant="outline">{STATUS_LABEL[savedStatus]}</Badge>
      </div>

      <div className="flex flex-col gap-2 sm:w-64">
        <Label htmlFor="page-status">Status</Label>
        <Select
          value={status}
          onValueChange={(value) => setStatus(value as ContentStatus)}
        >
          <SelectTrigger id="page-status" className="w-full">
            <SelectValue>
              {(value: string | null) =>
                value ? STATUS_LABEL[value as ContentStatus] : ""
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {STATUS_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="page-body">Conteúdo</Label>
        <Textarea
          id="page-body"
          value={body}
          onChange={(event) => setBody(event.target.value)}
          className="min-h-[420px] font-mono text-sm"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={handleSave} disabled={saving || !isDirty}>
          {saving ? "Salvando…" : "Salvar"}
        </Button>
        {savedAt && !error && (
          <span className="text-sm text-muted-foreground">
            Salvo às {savedAt}
          </span>
        )}
        {error && (
          <span className="text-sm font-medium text-foreground">{error}</span>
        )}
      </div>
    </div>
  );
}
