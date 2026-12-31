import { Mail, MessageCircle } from "lucide-react";
import { FaDiscord } from "react-icons/fa";

export const Contact = () => {
  return (
    <section
      id="contact"
      className="border-t border-[#252A34] bg-[#0F1217]/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 py-16 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#C8A25A] mb-3">
            Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#F2EFE9]">
            Let’s start a conversation.
          </h2>
          <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#B3AFA6]">
            Whether you’d like to collaborate on a web project, talk about rare coins and stamps, or connect about marathon running, feel free to reach out through email, WhatsApp, or Discord.
          </p>

          <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href="mailto:satyajit_jbl@yahoo.com"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#C8A25A] px-6 py-3 min-h-[44px] text-sm font-semibold text-[#0B0D10] hover:bg-[#D9B66F] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25A]"
            >
              <Mail size={16} />
              Email Me
            </a>

            <a
              href="https://wa.me/8801819864771"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#252A34] bg-[#12151B] px-5 py-3 min-h-[44px] text-sm font-medium text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors whitespace-nowrap"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>

            <a
              href="https://discord.com/users/1256318855937134744"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#252A34] bg-[#12151B] px-5 py-3 min-h-[44px] text-sm font-medium text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors whitespace-nowrap"
            >
              <FaDiscord size={17} />
              Discord
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
