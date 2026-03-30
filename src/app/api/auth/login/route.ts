import { NextResponse } from "next/server";
import { loginWithOrganization } from "@/lib/supabase/authRepository";

type LoginRequest = {
  email?: string;
  password?: string;
  organizationSlug?: string;
};

async function parseLoginRequest(request: Request): Promise<LoginRequest> {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    return (await request.json()) as LoginRequest;
  }

  const form = await request.formData();
  return {
    email: String(form.get("email") ?? ""),
    password: String(form.get("password") ?? ""),
    organizationSlug: String(form.get("organizationSlug") ?? ""),
  };
}

export async function POST(request: Request) {
  try {
    const body = await parseLoginRequest(request);
    const email = (body.email ?? "").trim().toLowerCase();
    const password = body.password ?? "";
    const organizationSlug = (body.organizationSlug ?? "").trim().toLowerCase();

    if (!email || !password || !organizationSlug) {
      return NextResponse.json(
        { error: "email, password and organizationSlug are required" },
        { status: 400 },
      );
    }

    const result = await loginWithOrganization({
      email,
      password,
      organizationSlug,
    });

    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json({
      userId: result.userId,
      organizationId: result.organizationId,
      role: result.role,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
