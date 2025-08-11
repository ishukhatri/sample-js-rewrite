import React from "react";
import Link from "next/link";
import url from "url"; // v6 UrlToWithrouter codemod will flag this

function HomePage() {
  const myUrl = url.parse("/about", true); // deprecated in Next.js usage
  return (
    <div>
      <h1>Welcome to Old Next.js</h1>
      <Link href="/about">
        <a>About Us</a>
      </Link>
    </div>
  );
}

export default HomePage;
