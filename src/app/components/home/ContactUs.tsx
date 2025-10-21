import { MailIcon, MapPinIcon, MessageCircle, PhoneIcon } from "lucide-react";
import Link from "next/link";

const ContactUs = () => (
  <div id="contact" className="min-h-fit bg-white flex items-start justify-center pb-16 md:items-start md:min-h-fit lg:items-center lg:min-h-fit lg:pt-8">
    <div className="w-full max-w-(--breakpoint-xl) mx-auto px-6 xl:px-0">
      <h2 className="text-4xl md:text-5xl text-center font-bold font-work text-primary">
        Besoin d'aide ? Contactez-nous !
      </h2>
      <p className="mt-2 text-base sm:text-lg text-hover text-center font-nunito">
        Notre équipe est disponible pour répondre à toutes vos questions.
      </p>
      <div className="mt-14 w-full flex justify-center gap-8 ">
        <div className="text-center flex flex-col items-center">
          <div className="h-12 w-12 flex items-center justify-center bg-primary/5 dark:bg-primary/10 text-primary rounded-full">
            <MailIcon />
          </div>
          <h3 className="mt-6 font-semibold text-xl font-work text-primary">
            Email
          </h3>
          <Link
            className="mt-4 font-medium text-primary underline"
            href="mailto:contact@cvrealite.ma"
          >
            contact@cvrealite.ma
          </Link>
        </div>
        <div className="text-center flex flex-col items-center">
          <div className="h-12 w-12 flex items-center justify-center bg-primary/5 dark:bg-primary/10 text-primary rounded-full">
            <PhoneIcon />
          </div>
          <h3 className="mt-6 font-semibold text-xl font-work text-primary">
            Whatsapp
          </h3>
          <Link
            className="mt-4 font-medium text-primary underline"
            href="tel:+212665708366"
          >
            +212 6 65 70 83 66
          </Link>
        </div>
      </div>
    </div>
  </div>
);

export default ContactUs;
