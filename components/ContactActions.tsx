import { Icon } from "./Icons";
import { profile } from "@/lib/content";

// The ways to reach me, lowest effort first: a call if a booking link is set, then LinkedIn, then the form.
export default function ContactActions({ align = "start" }: { align?: "start" | "center" }) {
  return (
    <div className={`flex flex-wrap gap-3 ${align === "center" ? "justify-center" : ""}`}>
      {profile.bookingUrl && (
        <a
          href={profile.bookingUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-gray-900 px-7 py-3.5 font-medium tracking-wide text-white shadow-lg transition-colors hover:bg-black"
        >
          <Icon.calendar className="mr-2 h-4 w-4" />
          Book a call on Topmate
        </a>
      )}
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-medium tracking-wide transition-colors ${
          profile.bookingUrl
            ? "border border-gray-300 text-gray-900 hover:border-gray-900"
            : "bg-gray-900 text-white shadow-lg hover:bg-black"
        }`}
      >
        <Icon.linkedin className="h-4 w-4" />
        Message me on LinkedIn
      </a>
      <a
        href={profile.contactForm}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center rounded-full border border-gray-300 px-7 py-3.5 font-medium tracking-wide text-gray-900 transition-colors hover:border-gray-900"
      >
        Send a note
      </a>
    </div>
  );
}
