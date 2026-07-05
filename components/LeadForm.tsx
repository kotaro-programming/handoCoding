"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { LeadFormType } from "@/types/lead";

type LeadFormProps = {
  formType: LeadFormType;
  seminarId?: string;
  seminarTitle?: string;
};

const serviceOptions = ["管理職研修", "新任リーダー研修", "若手育成", "オンボーディング設計", "組織開発ワークショップ"];

export function LeadForm({ formType, seminarId, seminarTitle }: LeadFormProps) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isContact = formType === "contact";
  const isMaterials = formType === "materials";

  const buttonLabel = useMemo(() => {
    if (formType === "seminar") return "セミナーに申し込む";
    if (formType === "materials") return "資料を請求する";
    return "問い合わせを送信する";
  }, [formType]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const payload = {
      formType,
      name: String(formData.get("name") || ""),
      company: String(formData.get("company") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      jobTitle: String(formData.get("jobTitle") || ""),
      inquiryType: String(formData.get("inquiryType") || ""),
      message: String(formData.get("message") || ""),
      interestedServices: formData.getAll("interestedServices").map(String),
      requestedMaterial: String(formData.get("requestedMaterial") || ""),
      considerationStatus: String(formData.get("considerationStatus") || ""),
      seminarId,
      seminarTitle,
      sourcePageUrl: window.location.href,
    };

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(result?.message || "送信に失敗しました。");
      }

      router.push(`/thanks?type=${formType}`);
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "送信に失敗しました。");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-md bg-white p-5 text-ink shadow-[0_26px_70px_rgba(0,0,0,0.28)] sm:p-7">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="氏名" name="name" required />
        <Field label="会社名" name="company" required />
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="メールアドレス" name="email" type="email" required />
        <Field label="電話番号" name="phone" type="tel" />
      </div>
      <Field label="役職" name="jobTitle" />

      {isContact && (
        <>
          <Select label="問い合わせ種別" name="inquiryType" required options={["サービス相談", "セミナー相談", "資料請求に関する質問", "その他"]} />
          <TextArea label="問い合わせ内容" name="message" required />
        </>
      )}

      {isMaterials && (
        <>
          <fieldset>
            <legend className="text-sm font-semibold text-ink">興味のあるサービス</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {serviceOptions.map((service) => (
                <label key={service} className="flex items-center gap-3 rounded-md border border-ink/14 px-3 py-3 text-sm text-ink/75 transition hover:border-clay">
                  <input name="interestedServices" value={service} type="checkbox" className="h-4 w-4 accent-clay" />
                  {service}
                </label>
              ))}
            </div>
          </fieldset>
          <Select label="希望資料" name="requestedMaterial" required options={["サービス概要資料", "管理職研修資料", "オンボーディング設計資料", "組織開発支援資料"]} />
          <Select label="検討状況" name="considerationStatus" required options={["情報収集", "比較検討中", "導入時期あり", "具体的な相談をしたい"]} />
        </>
      )}

      {formType === "seminar" && (
        <div className="rounded-md border border-ink/12 bg-ink px-4 py-3 text-sm font-medium text-white">
          申込セミナー: {seminarTitle}
        </div>
      )}

      {error && <p className="rounded-md bg-clay/10 px-4 py-3 text-sm font-semibold text-clay">{error}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="h-12 rounded-md bg-ink px-5 font-semibold text-white transition hover:bg-clay disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "送信中" : buttonLabel}
      </button>
    </form>
  );
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-ink">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        className="h-11 rounded-md border border-ink/15 bg-white px-3 text-base font-normal outline-none transition focus:border-clay focus:ring-2 focus:ring-clay/20"
      />
    </label>
  );
}

function Select({ label, name, options, required = false }: { label: string; name: string; options: string[]; required?: boolean }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-ink">
      {label}
      <select
        name={name}
        required={required}
        className="h-11 rounded-md border border-ink/15 bg-white px-3 text-base font-normal outline-none transition focus:border-clay focus:ring-2 focus:ring-clay/20"
      >
        <option value="">選択してください</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function TextArea({ label, name, required = false }: { label: string; name: string; required?: boolean }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-ink">
      {label}
      <textarea
        name={name}
        required={required}
        rows={6}
        className="rounded-md border border-ink/15 bg-white px-3 py-3 text-base font-normal outline-none transition focus:border-clay focus:ring-2 focus:ring-clay/20"
      />
    </label>
  );
}
