import { NextResponse } from 'next/server';

export async function GET() {
  const googleClientId = process.env.GOOGLE_CLIENT_ID;
  const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;
  
  const isGoogleAuthEnabled = !!(googleClientId && googleClientSecret && 
    googleClientId !== 'your-google-client-id-here' && 
    googleClientSecret !== 'your-google-client-secret-here');
  
  return NextResponse.json({ 
    enabled: isGoogleAuthEnabled,
    hasClientId: !!googleClientId,
    hasClientSecret: !!googleClientSecret
  });
}