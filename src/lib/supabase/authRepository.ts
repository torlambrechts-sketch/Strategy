import { supabase } from "./config";

export type RegistrationInput = {
  organizationName: string;
  organizationSlug: string;
  fullName: string;
  email: string;
  password: string;
};

export type LoginInput = {
  organizationSlug: string;
  email: string;
  password: string;
};

type RegistrationResult = {
  success: true;
  userId: string;
  organizationId: string | null;
  message: string;
};

type ErrorResult = {
  success: false;
  error: string;
};

type LoginResult = {
  ok: true;
  userId: string;
  organizationId: string;
  role: string;
};

type LoginErrorResult = {
  ok: false;
  error: string;
};

export async function registerOrganizationAccount(
  input: RegistrationInput,
): Promise<RegistrationResult | ErrorResult> {
  if (!supabase) {
    return { success: false, error: "Supabase client is not configured." };
  }

  const organizationSlug = input.organizationSlug.trim().toLowerCase();
  const email = input.email.trim().toLowerCase();
  const emailRedirectTo = process.env.NEXT_PUBLIC_APP_URL?.trim() || "http://localhost:3000";

  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password: input.password,
    options: {
      emailRedirectTo,
      data: {
        full_name: input.fullName,
        organization_name: input.organizationName,
        organization_slug: organizationSlug,
      },
    },
  });

  if (authError || !authData.user) {
    return {
      success: false,
      error: authError?.message ?? "Unable to create user account.",
    };
  }

  let organizationId: string | null = null;
  const { error: bootstrapError } = await supabase.rpc("bootstrap_organization_signup", {
    p_user_id: authData.user.id,
    p_full_name: input.fullName,
    p_organization_name: input.organizationName,
    p_organization_slug: organizationSlug,
    p_email: email,
  });

  if (!bootstrapError) {
    const { data: orgData } = await supabase
      .from("organizations")
      .select("id")
      .eq("slug", organizationSlug)
      .maybeSingle();
    organizationId = (orgData as { id: string } | null)?.id ?? null;
  }

  return {
    success: true,
    userId: authData.user.id,
    organizationId,
    message: "Registration successful. Check your email to confirm your account.",
  };
}

export async function loginWithOrganization(
  input: LoginInput,
): Promise<LoginResult | LoginErrorResult> {
  if (!supabase) {
    return { ok: false, error: "Supabase client is not configured." };
  }

  const organizationSlug = input.organizationSlug.trim().toLowerCase();
  const email = input.email.trim().toLowerCase();
  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email,
    password: input.password,
  });

  if (authError || !authData.user) {
    return {
      ok: false,
      error: authError?.message ?? "Invalid email or password.",
    };
  }

  const { data: membershipData, error: membershipError } = await supabase
    .from("organization_memberships")
    .select("id, role, organization_id, organizations!inner(slug)")
    .eq("user_id", authData.user.id)
    .eq("organizations.slug", organizationSlug)
    .maybeSingle();

  if (membershipError || !membershipData) {
    await supabase.auth.signOut();
    return {
      ok: false,
      error: "This user does not belong to the selected organization.",
    };
  }

  const membership = membershipData as {
    role: string;
    organization_id: string;
  };

  return {
    ok: true,
    userId: authData.user.id,
    organizationId: membership.organization_id,
    role: membership.role,
  };
}

export async function logout(): Promise<void> {
  if (!supabase) {
    return;
  }

  await supabase.auth.signOut();
}
