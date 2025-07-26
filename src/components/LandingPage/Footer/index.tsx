import Image from "next/image";

import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";

import ContactInformation from "./ContactInformation";
import SocialButtons from "./SocialButtons";
import ContactForm from "./ContactForm";

export default function Footer() {
  return (
    <footer className="border-t bg-[oklch(0.2683_0.0279_150.7681)] text-white">
      <MaxWidthWrapper className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 pb-12 md:grid-cols-2">
          <Image
            width={300}
            height={68}
            src="https://placehold.co/300x68?text=LOGO+MAS"
            alt="DEMA UIN Walisongo Logo"
          />
          <SocialButtons />
        </div>
        <div className="grid gap-12 md:grid-cols-2">
          <ContactInformation />
          <ContactForm />
        </div>
        <div className="pt-8">
          <p className="text-sm text-gray-400">© DEMA UIN Walisongo, 2024</p>
        </div>
      </MaxWidthWrapper>
    </footer>
  );
}
