import { AmpIncludeAmpAnalytics } from "next/amp"; // v8 WithampToConfig codemod

export const config = { amp: true };

export default function ContactPage() {
  return (
    <div>
      <h1>Contact Page</h1>
      <AmpIncludeAmpAnalytics />
    </div>
  );
}
