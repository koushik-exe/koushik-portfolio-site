import type { Metadata } from "next";

import { MessagesWorkspace } from "@/components/admin/messages-workspace";
import { getAdminMessages } from "@/lib/data/admin";

export const metadata: Metadata = {
  title: "Messages | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminMessagesPage() {
  const messages = await getAdminMessages();
  const contactReady = Boolean(
    process.env.CONTACT_EMAIL &&
      process.env.CONTACT_FROM &&
      process.env.RESEND_API_KEY,
  );

  return (
    <div className="mx-auto w-full max-w-content">
      <MessagesWorkspace
        contactReady={contactReady}
        messages={messages.map((message) => ({
          id: message.id,
          name: message.name,
          email: message.email,
          subject: message.subject,
          message: message.message,
          read: message.read,
          createdAt: message.createdAt.toISOString(),
        }))}
      />
    </div>
  );
}
