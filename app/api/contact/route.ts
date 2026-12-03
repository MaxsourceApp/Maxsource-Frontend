import { NextResponse } from "next/server";

const ghlCreateContactUrl = "https://services.leadconnectorhq.com/contacts/";
const ghlUploadMediaUrl = "https://services.leadconnectorhq.com/medias/upload-file";
const allowedApplicationPositions = new Set([
  "Project Manager",
  "Graphic Designer",
  "Content Writer",
  "SEO Specialist",
  "Front End Developer",
  "AI Engineer",
]);
const ghlCustomFieldIds = {
  serviceAreas: "oy1NKNIhHa7UL0vJb607",
  engagements: "851GVosWT2sQ1mnsJMq5",
  company: "O6PGENoT22ExkzCg6G1F",
  referralSource: "0B4AW8emqF6ott77DjyO",
  projectDetails: "R12pmQol2pFhFcVd9Nez",
};
const applicationCustomFieldIds = {
  position: "8gsdhktKzE6iDdxtiQ27",
  additionalInfo: "9rPbEWBAi9zoskNy9TqP",
  resume: "ai84iUZYwiRJkfJf0Cis",
};
const allowedServiceAreas = new Set([
  "AI & Business Automation",
  "Custom Software Development",
  "Dedicated Development Teams",
  "Healthcare Technology & Operations",
  "Ecommerce Development",
  "Digital Marketing & Automation",
]);
const allowedEngagements = new Set([
  "Individual specialists",
  "Dedicated team",
  "Managed service",
  "Fixed-scope project",
]);
const allowedReferralSources = new Set([
  "Google Search",
  "Referral",
  "LinkedIn",
  "Social Media",
  "Existing Client",
  "Other",
]);

interface ContactSubmission {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  referralSource: string;
  projectDetails: string;
  website: string;
  serviceAreas: string[];
  engagements: string[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function getApplicationText(form: FormData, key: string) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function isAllowedResume(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase();
  const allowedTypes = new Set([
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ]);
  return (
    ["pdf", "doc", "docx"].includes(extension ?? "") &&
    (!file.type || allowedTypes.has(file.type)) &&
    file.size > 0 &&
    file.size <= 10 * 1024 * 1024
  );
}

async function submitApplication(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "The application could not be read. Please try again." },
      { status: 400 },
    );
  }

  const firstName = getApplicationText(form, "firstName");
  const lastName = getApplicationText(form, "lastName");
  const email = getApplicationText(form, "email");
  const phone = getApplicationText(form, "phone");
  const city = getApplicationText(form, "city");
  const country = getApplicationText(form, "country");
  const address = getApplicationText(form, "address");
  const position = getApplicationText(form, "position");
  const additionalInfo = getApplicationText(form, "additionalInfo");
  const website = getApplicationText(form, "website");
  const resume = form.get("resume");

  if (website) {
    return NextResponse.json({ ok: true });
  }

  if (
    !firstName ||
    firstName.length > 100 ||
    !lastName ||
    lastName.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !/^[+()\d.\-\s]{7,30}$/.test(phone) ||
    !city ||
    city.length > 150 ||
    !country ||
    country.length > 150 ||
    !address ||
    address.length > 500 ||
    !allowedApplicationPositions.has(position) ||
    additionalInfo.length > 5000 ||
    !(resume instanceof File) ||
    !isAllowedResume(resume)
  ) {
    return NextResponse.json(
      { error: "Please check your details and attach a valid CV, then try again." },
      { status: 400 },
    );
  }

  const config = {
    token: process.env.GHL_API_TOKEN,
    locationId: process.env.GHL_LOCATION_ID,
  };
  const missingConfig = Object.entries(config)
    .filter(([, value]) => !value?.trim())
    .map(([key]) => key);

  if (missingConfig.length > 0) {
    console.error("GHL application form is missing server configuration:", missingConfig);
    return NextResponse.json(
      { error: "The application form is not fully configured. Please contact us by email." },
      { status: 503 },
    );
  }

  const uploadForm = new FormData();
  uploadForm.append("file", resume, resume.name);
  uploadForm.append("locationId", config.locationId!);

  let uploadResponse: Response;
  try {
    uploadResponse = await fetch(ghlUploadMediaUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.token}`,
        Version: "2021-07-28",
      },
      body: uploadForm,
      cache: "no-store",
      signal: AbortSignal.timeout(30000),
    });
  } catch (error) {
    console.error(
      "GHL resume upload request failed:",
      error instanceof Error ? error.message : "Unknown network error",
    );
    return NextResponse.json(
      { error: "We could not upload your CV right now. Please try again." },
      { status: 502 },
    );
  }

  let uploadResult: unknown;
  try {
    uploadResult = await uploadResponse.json();
  } catch {
    console.error("GHL resume upload returned an invalid response.");
    return NextResponse.json(
      { error: "We could not upload your CV right now. Please try again." },
      { status: 502 },
    );
  }

  if (!uploadResponse.ok || !isRecord(uploadResult)) {
    console.error("GHL resume upload returned status:", uploadResponse.status);
    return NextResponse.json(
      { error: "We could not upload your CV right now. Please try again." },
      { status: 502 },
    );
  }

  const uploadData = isRecord(uploadResult.data) ? uploadResult.data : uploadResult;
  const resumeUrl = [uploadData.url, uploadData.fileUrl, uploadData.uploadedFileUrl]
    .find((value): value is string => typeof value === "string" && value.length > 0);

  if (!resumeUrl) {
    console.error("GHL resume upload response did not contain a file URL.");
    return NextResponse.json(
      { error: "We could not upload your CV right now. Please try again." },
      { status: 502 },
    );
  }

  const ghlPayload = {
    locationId: config.locationId,
    tags: ["career-application"],
    firstName,
    lastName,
    email: email.toLowerCase(),
    phone,
    city,
    country,
    address1: address,
    customFields: [
      { id: applicationCustomFieldIds.position, value: position },
      { id: applicationCustomFieldIds.additionalInfo, value: additionalInfo },
      { id: applicationCustomFieldIds.resume, value: resumeUrl },
    ],
  };

  let contactResponse: Response;
  try {
    contactResponse = await fetch(ghlCreateContactUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.token}`,
        "Content-Type": "application/json",
        Version: "2021-07-28",
      },
      body: JSON.stringify(ghlPayload),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
  } catch (error) {
    console.error(
      "GHL application contact request failed:",
      error instanceof Error ? error.message : "Unknown network error",
    );
    return NextResponse.json(
      { error: "We could not submit your application right now. Please try again." },
      { status: 502 },
    );
  }

  if (!contactResponse.ok) {
    console.error("GHL application contact request returned status:", contactResponse.status);
    return NextResponse.json(
      { error: "We could not submit your application right now. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}

function isContactSubmission(value: unknown): value is ContactSubmission {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.firstName === "string" &&
    typeof value.lastName === "string" &&
    typeof value.email === "string" &&
    typeof value.phone === "string" &&
    typeof value.company === "string" &&
    typeof value.referralSource === "string" &&
    typeof value.projectDetails === "string" &&
    typeof value.website === "string" &&
    isStringArray(value.serviceAreas) &&
    isStringArray(value.engagements)
  );
}

function isValidSubmission(submission: ContactSubmission) {
  return (
    submission.firstName.trim().length > 0 &&
    submission.firstName.length <= 100 &&
    submission.lastName.trim().length > 0 &&
    submission.lastName.length <= 100 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submission.email) &&
    submission.email.length <= 254 &&
    /^[+()\d.\-\s]{7,30}$/.test(submission.phone) &&
    submission.company.trim().length > 0 &&
    submission.company.length <= 200 &&
    (submission.referralSource === "" ||
      allowedReferralSources.has(submission.referralSource)) &&
    submission.projectDetails.length <= 5000 &&
    submission.serviceAreas.length > 0 &&
    submission.serviceAreas.every((area) => allowedServiceAreas.has(area)) &&
    submission.engagements.length > 0 &&
    submission.engagements.every((engagement) =>
      allowedEngagements.has(engagement),
    )
  );
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.includes("multipart/form-data")) {
    return submitApplication(request);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "The enquiry could not be read. Please try again." },
      { status: 400 },
    );
  }

  if (!isContactSubmission(payload)) {
    return NextResponse.json(
      { error: "Please complete the enquiry form and try again." },
      { status: 400 },
    );
  }

  if (payload.website.trim()) {
    return NextResponse.json({ ok: true });
  }

  if (!isValidSubmission(payload)) {
    return NextResponse.json(
      { error: "Please check your details and selections, then try again." },
      { status: 400 },
    );
  }

  const config = {
    token: process.env.GHL_API_TOKEN,
    locationId: process.env.GHL_LOCATION_ID,
  };
  const missingConfig = Object.entries(config)
    .filter(([, value]) => !value?.trim())
    .map(([key]) => key);

  if (missingConfig.length > 0) {
    console.error("GHL contact form is missing server configuration:", missingConfig);
    return NextResponse.json(
      { error: "The enquiry form is not fully configured. Please contact us by email." },
      { status: 503 },
    );
  }

  const ghlPayload = {
    locationId: config.locationId,
    tags: ["contact-us"],
    firstName: payload.firstName.trim(),
    lastName: payload.lastName.trim(),
    email: payload.email.trim().toLowerCase(),
    phone: payload.phone.trim(),
    companyName: payload.company.trim(),
    customFields: [
      {
        id: ghlCustomFieldIds.serviceAreas,
        value: payload.serviceAreas.join(", "),
      },
      {
        id: ghlCustomFieldIds.engagements,
        value: payload.engagements.join(", "),
      },
      {
        id: ghlCustomFieldIds.company,
        value: payload.company.trim(),
      },
      {
        id: ghlCustomFieldIds.referralSource,
        value: payload.referralSource,
      },
      {
        id: ghlCustomFieldIds.projectDetails,
        value: payload.projectDetails.trim(),
      },
    ],
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  let response: Response;

  try {
    response = await fetch(ghlCreateContactUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.token}`,
        "Content-Type": "application/json",
        Version: "2021-07-28",
      },
      body: JSON.stringify(ghlPayload),
      signal: controller.signal,
      cache: "no-store",
    });
  } catch (error) {
    console.error(
      "GHL contact upsert request failed:",
      error instanceof Error ? error.message : "Unknown network error",
    );
    return NextResponse.json(
      { error: "We could not send your enquiry right now. Please try again." },
      { status: 502 },
    );
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    console.error("GHL contact upsert returned status:", response.status);
    return NextResponse.json(
      { error: "We could not send your enquiry right now. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
