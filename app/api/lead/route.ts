import { NextResponse } from "next/server";
import { upsertHubSpotContact } from "@/lib/hubspot";
import type { LeadPayload } from "@/types/lead";

const validFormTypes = new Set(["contact", "materials", "seminar"]);

function validatePayload(payload: Partial<LeadPayload>) {
  if (!payload.formType || !validFormTypes.has(payload.formType)) return "フォーム種別が不正です。";
  if (!payload.name?.trim()) return "氏名を入力してください。";
  if (!payload.company?.trim()) return "会社名を入力してください。";
  if (!payload.email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) return "メールアドレスを確認してください。";
  if (payload.formType === "contact" && !payload.message?.trim()) return "問い合わせ内容を入力してください。";
  if (payload.formType === "seminar" && (!payload.seminarId || !payload.seminarTitle)) return "セミナー情報が不正です。";
  return null;
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as LeadPayload;
    const validationError = validatePayload(payload);

    if (validationError) {
      return NextResponse.json({ message: validationError }, { status: 400 });
    }

    await upsertHubSpotContact(payload);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "送信に失敗しました。時間をおいて再度お試しください。" },
      { status: 500 },
    );
  }
}
