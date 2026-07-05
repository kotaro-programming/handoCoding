export type LeadFormType = "contact" | "materials" | "seminar";

export type LeadPayload = {
  formType: LeadFormType;
  name: string;
  company: string;
  email: string;
  phone?: string;
  jobTitle?: string;
  inquiryType?: string;
  message?: string;
  interestedServices?: string[];
  requestedMaterial?: string;
  considerationStatus?: string;
  seminarId?: string;
  seminarTitle?: string;
  sourcePageUrl?: string;
};
