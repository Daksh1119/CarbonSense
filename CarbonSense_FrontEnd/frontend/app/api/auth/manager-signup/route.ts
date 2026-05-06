/**
 * POST /api/auth/manager-signup
 * Creates a Supabase Auth user with role=manager,
 * inserts a user_profile row, and records the consent.
 */

import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabaseClient';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      email,
      password,
      firstName,
      lastName,
      jobTitle,
      phone,
      companyName,
      industry,
      companySize,
      country,
      digitalSignature,
      consentVersion,
    } = body;

    if (!email || !password || !firstName || !lastName || !companyName || !country) {
      return NextResponse.json(
        { error: 'Required fields: email, password, firstName, lastName, companyName, country.' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json({ error: 'Password must be at least 8 characters.' }, { status: 400 });
    }

    const supabaseAdmin = getSupabaseAdmin();

    // 1. Create the Supabase Auth user
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // managers are auto-confirmed
      user_metadata: {
        first_name: firstName,
        last_name: lastName,
        role: 'manager',
      },
    });

    if (authError || !authData.user) {
      console.error('[manager-signup] Auth error:', authError);
      if (authError?.message?.includes('already registered')) {
        return NextResponse.json(
          { error: 'An account with this email already exists. Please sign in instead.' },
          { status: 409 }
        );
      }
      return NextResponse.json({ error: authError?.message ?? 'User creation failed.' }, { status: 500 });
    }

    const userId = authData.user.id;

    // 2. Insert user_profile (manager, auto-approved)
    const { error: profileError } = await supabaseAdmin.from('user_profiles').insert({
      id: userId,
      email,
      role: 'manager',
      approved: true,
      first_name: firstName,
      last_name: lastName,
      job_title: jobTitle ?? null,
      phone: phone ?? null,
      organization_name: companyName,
    });

    if (profileError) {
      console.error('[manager-signup] Profile insert error:', profileError);
      // Non-fatal — auth user is still created, they can still log in
    }

    // 3. Record consent agreement
    if (digitalSignature) {
      const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
      const { error: consentError } = await supabaseAdmin.from('manager_consents').insert({
        user_id: userId,
        consent_version: consentVersion || 'v1.0',
        digital_signature: digitalSignature,
        ip_address: typeof ip === 'string' ? ip.split(',')[0].trim() : 'unknown',
      });

      if (consentError) {
        console.error('[manager-signup] Consent insert error:', consentError);
        // Non-fatal
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Manager account created successfully. You can now sign in.',
      userId,
    });
  } catch (err) {
    console.error('[manager-signup] Unexpected error:', err);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
