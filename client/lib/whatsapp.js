export const WHATSAPP_NUMBER = "2348065043934";

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatEnquiryMessage({
  name,
  type,
  service,
  course,
  projectName,
  details,
}) {
  const lines = ["Hello DivulgeHub,", ""];

  if (type === "academy") {
    lines.push("*Enquiry Type:* Academy Enrolment");
    if (course) lines.push(`*Course:* ${course}`);
  } else if (type === "partnership") {
    lines.push("*Enquiry Type:* Partnership Programme");
    if (projectName) lines.push(`*Project / Startup:* ${projectName}`);
  } else if (type === "service") {
    lines.push("*Enquiry Type:* Agency Services");
    if (service) lines.push(`*Service:* ${service}`);
  } else {
    lines.push("*Enquiry Type:* General Enquiry");
  }

  lines.push(`*Name:* ${name}`);

  if (details && details.trim()) {
    lines.push("");
    lines.push("*Details:*");
    lines.push(details.trim());
  }

  return lines.join("\n");
}
