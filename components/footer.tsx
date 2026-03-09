import Image from "next/image"
import { TermsDialog } from "./terms-dialog"

export function Footer() {
  return (
    <footer className="bg-[#d4c5b0] border-t border-[#1a2e1a]/10">
      <div className="container mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="flex flex-col md:flex-row justify-between gap-8 md:gap-12">
          {/* Left side: Logo and location */}
          <div className="flex flex-col gap-3">
            <Image
              src="/logo.png"
              alt="Vandhanam Stays Logo"
              width={96}
              height={96}
              className="h-20 md:h-24 w-auto object-contain"
              loading="eager"
              quality={40}
              priority
            />
            <p className="text-[#1a2e1a]/70 text-sm md:text-base uppercase tracking-wider">Vagamon, Kerala</p>
          </div>

          {/* Right side: Contact, Terms, and Links columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {/* Contact column */}
            <div className="flex flex-col gap-3">
              <h3 className="text-[#1a2e1a] text-sm md:text-base uppercase tracking-wider font-semibold mb-1">
                Contact
              </h3>
              <a
                href="tel:+919495392897"
                className="text-[#1a2e1a]/80 text-sm md:text-base uppercase tracking-wide hover:text-[#1a2e1a] transition-colors"
              >
                +91 94953 92897
              </a>
              <a
                href="mailto:vandhanamstay@gmail.com"
                className="text-[#1a2e1a]/80 text-sm md:text-base uppercase tracking-wide hover:text-[#1a2e1a] transition-colors"
              >
                vandhanamstay@gmail.com
              </a>
              <a
                href="https://www.google.com/maps/place/9%C2%B039'31.9%22N+76%C2%B054'41.9%22E/@9.6588637,76.9090647,17z/data=!3m1!4b1!4m4!3m3!8m2!3d9.6588637!4d76.9116396?hl=en&entry=ttu&g_ep=EgoyMDI1MTAxMi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1a2e1a]/80 text-sm md:text-base uppercase tracking-wide hover:text-[#1a2e1a] transition-colors"
              >
                Location
              </a>
            </div>

            {/* Terms column */}
            <div className="flex flex-col gap-3">
              <h3 className="text-[#1a2e1a] text-sm md:text-base uppercase tracking-wider font-semibold mb-1">
                Terms
              </h3>
              <TermsDialog title="Terms and Conditions" triggerText="Terms and Conditions">
                {`• All guests are required to provide valid proof of identity at the time of check-in.
• Details of non-resident visitors should be informed at the property.
• Non-resident guests are not allowed at the property after 10 PM.
• Pets are not allowed in the resort.
• Our property does not tolerate any use of drugs and narcotics in the property.
• Any parties/functions or loud music is not permitted.
• Outside food is not permitted in the resort.
• The tariff is in Indian Rupees.`}
              </TermsDialog>
              <TermsDialog title="Cancellation Policy" triggerText="Cancellation Policy">
                {`• No refund is provided for NO SHOW.
• Bookings cancelled during 30 Days window will be fully refunded.
• Bookings cancelled during 15 Days window will be charged 50% of the booking amount.
• Bookings cancelled during 7 days window will be charged 100% of the booking amount.`}
              </TermsDialog>
              <TermsDialog title="Check-in & Check-out" triggerText="Check-in & Check-out">
                {`Although we strive to accommodate early check-in whenever possible, your room availability depends on whether we have other guests already staying with us. Do let us know when you plan to arrive in advance.

Check-in: After 1300 hrs IST
Check-out: Before 1100 hrs IST`}
              </TermsDialog>
              <TermsDialog title="Child Policies" triggerText="Child Policy">
                {`• Children of all ages are welcome. However, please remember that we have an infinity and plunge pools around so children must be supervised at all times.
• Any child aged 10 years and above will be treated as an adult with charges as applicable.
• Children below the age of 5 may stay free of charge.
• It should be noted, we have just four extra beds on our property.`}
              </TermsDialog>
              <TermsDialog title="House Rules" triggerText="House Rules">
                {`• Smoking is not permitted inside any of our rooms. You could, however, use the designated smoking area outdoors.
• We love pets as much as you do but the property as a policy is not pet friendly so bringing your pet over is not an option.`}
              </TermsDialog>
            </div>

            {/* Links column */}
            <div className="flex flex-col gap-3">
              <h3 className="text-[#1a2e1a] text-sm md:text-base uppercase tracking-wider font-semibold mb-1">Links</h3>
              <a
                href="https://www.instagram.com/vandhanam_stay?igsh=MXdzMWZkOGo5djA3NA=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1a2e1a]/80 text-sm md:text-base uppercase tracking-wide hover:text-[#1a2e1a] transition-colors"
              >
                Instagram
              </a>
              <div className="flex flex-col gap-1.5 mt-2">
                <span className="text-[#1a2e1a]/60 text-xs md:text-sm uppercase tracking-wider font-medium">
                  Our Sister Retreat
                </span>
                <a
                  href="https://www.peyolisplace.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1a2e1a]/80 text-sm md:text-base uppercase tracking-wide hover:text-[#1a2e1a] transition-colors"
                >
                  Peyoli Space - Cherai
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
