import Image from "@/components/ui/SmartImage";
import { Alex_Brush } from "next/font/google";
import { pageSerif } from "@/components/about/PageHero";
import { assetImg } from "@/data/assetImages";

const photo = assetImg("md/MD.webp");

const signature = Alex_Brush({ subsets: ["latin"], weight: "400" });

const GOLD_FRAME = "rounded-3xl p-[2px] bg-[linear-gradient(145deg,#fff0a8_0%,#c9962c_35%,#8f6c22_60%,#f0cf7a_100%)] shadow-[0_30px_55px_-28px_rgba(60,20,0,0.85)]";
const GOLD_TEXT = "bg-[linear-gradient(180deg,#ffe28a_0%,#f0bf3c_60%,#d99a1c_100%)] bg-clip-text text-transparent";

const FOCUS = [
  "To promote the child’s overall development",
  "To encourage a lifelong love of learning",
  "To develop physical, mental, social, emotional, and spiritual strength",
  "To foster team spirit and individual and group excellence",
  "To provide world class infrastructure and faculty",
  "To focus on Multiple Intelligence in the upbringing of children",
  "To inculcate human values that will help the student face life’s challenges and be successful in life",
];

// Our Motto and the Chief Mentor's message, from the ACHARIYA prospectus
export default function FounderMessage() {
  return (
    <section id="message" className="py-8 lg:py-10 scroll-mt-28">
      <div className="site-container grid lg:grid-cols-2 gap-6 lg:gap-8">
        <div className={GOLD_FRAME}>
          <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-2px)] bg-[radial-gradient(ellipse_at_20%_0%,#2a3270_0%,#14183a_60%,#0e1130_100%)] p-7 sm:p-10 text-white">
            <span className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#e3b64a]/30" aria-hidden="true" />
            <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} relative font-bold uppercase tracking-wide`}>
              Our <span className={GOLD_TEXT}>Motto</span>
            </h2>
            <p className="relative mt-2 font-bold uppercase tracking-wider text-sm sm:text-lg text-white">Change : Evolve : Transcend</p>
            <span className="relative mt-3 block h-[3px] w-16 rounded-full bg-gradient-to-r from-[#fff0a8] to-[#c9962c]" aria-hidden="true" />
            <p className="relative mt-5 text-sm sm:text-base leading-relaxed text-white/90">
              To make appropriate changes in every child’s PHYSICAL, MENTAL, INTELLECTUAL, EMOTIONAL, and SPIRITUAL
              PERSONALITY, and to develop and elevate them to lead a higher life, to excel in their current nature, and to
              elevate them to become an ACHARIYAN.
            </p>
            <h3 className="relative mt-6 font-bold text-base sm:text-lg text-[#f0cf7a]">At ACHARIYA, our focus is</h3>
            <ul className="relative mt-3 space-y-2.5">
              {FOCUS.map((item) => (
                <li key={item} className="flex gap-3 text-sm sm:text-base leading-relaxed text-white/90">
                  <span className="mt-2 w-2 h-2 shrink-0 rotate-45 bg-[#e8b531]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={GOLD_FRAME}>
          <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-2px)] bg-[radial-gradient(ellipse_at_20%_0%,#b3262c_0%,#98141a_45%,#7a0f14_100%)] p-7 sm:p-10 text-white">
            <span className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#e3b64a]/30" aria-hidden="true" />
            <h2 className={`text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${pageSerif.className} relative font-bold uppercase tracking-wide`}>
              Message from <span className={`block ${GOLD_TEXT}`}>The Chief Mentor</span>
            </h2>
            <span className="relative mt-3 block h-[3px] w-16 rounded-full bg-gradient-to-r from-[#fff0a8] to-[#c9962c]" aria-hidden="true" />
            <div className="relative mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-white/90">
              <p>
                As the CHIEF MENTOR, I am pleased with the positive feedback and comments from parents and students who
                have chosen ACHARIYA. This prospectus will provide you with information about the ACHARIYA GROUP OF SCHOOLS
                and its uniqueness in every way.
              </p>
              <p>
                I encourage parents to choose ACHARIYA to assist their children in MANIFESTING THEIR POTENTIAL and making
                the most of their lives. ACHARIYA’s Educational Design, Methodology, Infrastructure, and Systems are
                entirely focused on the holistic development of the child. The highly motivated and well-trained teaching
                faculty, as well as the intellectual environment provided, combined with the serene beauty, will make this
                the ideal school for your child.
              </p>
              <p>Dear parents, choose ACHARIYA TO GIVE YOUR child a life of abundance and choice.</p>
              <p>I am happy to welcome your child to the family of ACHARIYA</p>
            </div>
            <div className="relative mt-6 pt-5 border-t border-[#e3b64a]/30 flex items-center gap-4">
              <span className="relative w-12 h-12 sm:w-16 sm:h-16 shrink-0 overflow-hidden rounded-full ring-2 ring-[#e8b531]">
                <Image src={photo} alt="Dr. J. Arawindhan" fill sizes="64px" className="object-cover object-[50%_20%]" />
              </span>
              <div>
                <p className="text-sm text-white/85">With All Love, Joy &amp; Happiness</p>
                <p className={`${signature.className} whitespace-nowrap text-[1.3rem] min-[400px]:text-[1.6rem] sm:text-4xl leading-tight text-[#f0cf7a]`}>Dr. J. Arawindhan</p>
                <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">Chief Mentor</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
