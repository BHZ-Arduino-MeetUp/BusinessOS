import { NextRequest, NextResponse } from "next/server";

import { getPage, savePage } from "@/lib/content";
import { isKnownPageId } from "@/lib/sections";
import type { SavePageInput } from "@/lib/types";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, { params }: RouteParams) {
  const { id } = await params;

  if (!isKnownPageId(id)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const page = getPage(id);
  if (!page) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(page);
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;

  if (!isKnownPageId(id)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (!getPage(id)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  let body: SavePageInput;
  try {
    body = (await request.json()) as SavePageInput;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  try {
    const updated = savePage(id, body);
    return NextResponse.json(updated);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
