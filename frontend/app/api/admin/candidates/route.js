import { NextResponse } from 'next/server';
import { listAdminCandidates } from '@/features/candidates/server/adminCandidates';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const candidates = await listAdminCandidates();
    return NextResponse.json(
      { candidates },
      { headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate' } }
    );
  } catch (error) {
    return NextResponse.json(
      { message: 'Không thể tải danh sách ứng viên.', error: String(error) },
      { status: 500 }
    );
  }
}
