import { renderSocialImage } from "@/lib/social-image";
import { socialImageResponse } from "@/lib/social-image-response";

export const dynamic = "force-static";

export async function GET() {
  return socialImageResponse(renderSocialImage);
}
