import { NextResponse } from 'next/server';
import { isCookieSecure } from '@/lib/cookie-secure';

export async function POST() {
  const response = NextResponse.json(
    { success: true, message: 'Logout berhasil' },
    { status: 200 }
  );

  // Clear session cookie
  response.cookies.set('admin-session', '', {
    httpOnly: true,
    secure: isCookieSecure(),
    sameSite: 'lax',
    maxAge: 0,
    path: '/',
  });

  return response;
}
