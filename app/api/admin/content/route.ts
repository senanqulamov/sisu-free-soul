import { NextResponse } from 'next/server'
import { publishedContent } from '@/content/cms'
import { requireAdmin } from '@/lib/admin-auth'
import { getRepositoryRevision, getPublishedContentAt } from '@/lib/github'
export async function GET() {
  try {
    await requireAdmin()
    try { const revision = await getRepositoryRevision(); const content = await getPublishedContentAt(revision); return NextResponse.json({ content: Object.keys(content).length ? content : publishedContent, revision }) }
    catch { return NextResponse.json({ content: publishedContent, revision: 'local-development', publishingConfigured: false }) }
  } catch { return NextResponse.json({ error: 'Unable to load published content.' }, { status: 401 }) }
}
