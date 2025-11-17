import {
  PhoneCall,
  TwitterIcon,
  LinkedinIcon,
} from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
      <footer className="border-t bg-blue-50">
        <div className="max-w-(--breakpoint-xl) mx-auto">

          <div className="py-8 flex flex-col-reverse sm:flex-row items-center justify-between gap-x-2 gap-y-5 px-6 xl:px-0">
            {/* Copyright */}
            <span className="text-primary font-nunito">
              &copy; {new Date().getFullYear()}{" "}
              <Link href="/" className="underline font-work hover:text-hover font-semibold" target="_blank">
                CVRéalité 
              </Link>, 
                Tous droits réservés
            </span>

            <div className="flex items-center gap-5">
              <Link href="#" target="_blank">
                <TwitterIcon className="h-5 w-5 text-purple-600" />
              </Link>
              <Link href="#" target="_blank">
                <LinkedinIcon className="h-5 w-5 text-purple-600" />
              </Link>
              <Link href="#" target="_blank">
                <PhoneCall className="h-5 w-5 text-purple-600" />
              </Link>
            </div>
          </div>
        </div>
      </footer>
  );
};

export default Footer;
