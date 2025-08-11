import Image from "next/image"; // v13 NextImageToLegacyImage codemod

export default function OldImageComponent() {
  return (
    <div>
      <Image src="/logo.png" width={200} height={200} />
    </div>
  );
}
