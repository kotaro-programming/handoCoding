import type { LeadPayload } from "@/types/lead";

const HUBSPOT_BASE_URL = "https://api.hubapi.com";

type HubSpotProperties = Record<string, string>;

function splitName(name: string) {
  const normalized = name.trim().replace(/\s+/g, " ");
  const [lastName, ...rest] = normalized.split(" ");
  return {
    lastname: lastName || normalized,
    firstname: rest.join(" "),
  };
}

function customFormType(formType: LeadPayload["formType"]) {
  const labels = {
    contact: "お問い合わせ",
    materials: "資料請求",
    seminar: "セミナー申込",
  };
  return labels[formType];
}

function toHubSpotProperties(payload: LeadPayload): HubSpotProperties {
  const { firstname, lastname } = splitName(payload.name);
  const properties: HubSpotProperties = {
    email: payload.email,
    firstname,
    lastname,
    company: payload.company,
    lifecyclestage: "lead",
    hs_lead_status: "NEW",
    luma_form_type: customFormType(payload.formType),
    luma_lead_source: "Webフォーム",
  };

  const optionalProperties: HubSpotProperties = {
    phone: payload.phone || "",
    jobtitle: payload.jobTitle || "",
    luma_inquiry_type: payload.inquiryType || "",
    luma_inquiry_message: payload.message || "",
    luma_interested_services: payload.interestedServices?.join(";") || "",
    luma_requested_material: payload.requestedMaterial || "",
    luma_consideration_status: payload.considerationStatus || "",
    luma_seminar_id: payload.seminarId || "",
    luma_seminar_title: payload.seminarTitle || "",
    luma_source_page_url: payload.sourcePageUrl || "",
  };

  for (const [key, value] of Object.entries(optionalProperties)) {
    if (value) {
      properties[key] = value;
    }
  }

  return properties;
}

async function hubspotRequest<T>(path: string, init: RequestInit): Promise<T> {
  const token = process.env.HUBSPOT_ACCESS_TOKEN;
  if (!token) {
    throw new Error("HUBSPOT_ACCESS_TOKEN is not set");
  }

  const response = await fetch(`${HUBSPOT_BASE_URL}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`HubSpot API error: ${response.status} ${body}`);
  }

  return response.json() as Promise<T>;
}

async function findContactIdByEmail(email: string) {
  const result = await hubspotRequest<{ results: Array<{ id: string }> }>("/crm/v3/objects/contacts/search", {
    method: "POST",
    body: JSON.stringify({
      filterGroups: [
        {
          filters: [
            {
              propertyName: "email",
              operator: "EQ",
              value: email,
            },
          ],
        },
      ],
      properties: ["email"],
      limit: 1,
    }),
  });

  return result.results[0]?.id;
}

export async function upsertHubSpotContact(payload: LeadPayload) {
  const properties = toHubSpotProperties(payload);
  const contactId = await findContactIdByEmail(payload.email);

  if (contactId) {
    return hubspotRequest(`/crm/v3/objects/contacts/${contactId}`, {
      method: "PATCH",
      body: JSON.stringify({ properties }),
    });
  }

  return hubspotRequest("/crm/v3/objects/contacts", {
    method: "POST",
    body: JSON.stringify({ properties }),
  });
}
