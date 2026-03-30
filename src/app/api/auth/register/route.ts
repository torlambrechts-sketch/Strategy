import { NextResponse } from "next/server";
import { registerOrganizationAccount } from "@/lib/supabase/authRepository";

type RegisterPayload = {
  organizationName?: string;
  organizationSlug?: string;
  fullName?: string;
  email?: string;
  password?: string;
};

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  let payload: RegisterPayload;
  if (contentType.includes("application/json")) {
    payload = (await request.json()) as RegisterPayload;
  } else {
    const formData = await request.formData();
    payload = {
      organizationName: String(formData.get("organizationName") ?? ""),
      organizationSlug: String(formData.get("organizationSlug") ?? ""),
      fullName: String(formData.get("fullName") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    };
  }

  if (
    !payload.organizationName ||
    !payload.organizationSlug ||
    !payload.fullName ||
    !payload.email ||
    !payload.password
  ) {
    return NextResponse.json(
      { error: "organizationName, organizationSlug, fullName, email and password are required." },
      { status: 400 },
    );
  }

  const result = await registerOrganizationAccount({
    organizationName: payload.organizationName,
    organizationSlug: payload.organizationSlug,
    fullName: payload.fullName,
    email: payload.email,
    password: payload.password,
  });

  if (!result.success) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  return NextResponse.json(
    {
      userId: result.userId,
      organizationId: result.organizationId,
      message: result.message,
    },
    { status: 201 },
  );
}
