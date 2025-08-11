import Link from "next/link"; // v13_0.NewLink codemod

export default function OldLinkComponent() {
  return (
    <div>
      <Link href="/contact">
        <a>Contact Us</a>
      </Link>
    </div>
  );
}
