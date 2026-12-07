import { createSocialCardImage } from "@/lib/social-card";

export const alt = "Ayush Vishwakarma — Full Stack, Android & AI Architect";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return createSocialCardImage();
}
