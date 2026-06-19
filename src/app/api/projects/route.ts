import { NextResponse } from "next/server";
import { createProjectRow, listProjectRows } from "@/lib/notion";

export async function GET() {
  try {
    const rows = await listProjectRows();
    return NextResponse.json({ rows });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { project, domain, status, focusArea, notes } = body;
    if (!project || typeof project !== "string") {
      return NextResponse.json({ error: "Project name is required." }, { status: 400 });
    }
    const created = await createProjectRow({
      project,
      domain: domain ?? "",
      status: status ?? "",
      focusArea: focusArea ?? "",
      notes: notes ?? "",
    });
    return NextResponse.json({ created });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Unknown error" },
      { status: 500 }
    );
  }
}
