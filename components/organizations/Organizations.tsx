import CurvedLensCarousel, { type LensSlide } from "@/components/ui/3d-curved-carousel";

type MediaEntry = readonly [file: string, caption: string];

function slidesFor(title: string, entries: readonly MediaEntry[]): LensSlide[] {
  return entries.map(([file, caption]) => ({
    title,
    caption,
    image: `/certificates/${file}`,
  }));
}

const activities = [
  ...slidesFor("VASCOMM Internship", [
    ["magang-vascomm.jpeg", "A moment from my business analysis internship with VASCOMM."],
    ["magang-vascomm-1.jpeg", "Documentation from my APINDO AUM Merdeka placement."],
    ["magang-vascomm-2.jpeg", "A look at my time with the VASCOMM team."],
    ["magang-vascomm-3.jpeg", "Another moment from the internship."],
  ]),
  ...slidesFor("Google Student Ambassador", [
    ["gsa-1.jpeg", "A moment from the Google Student Ambassador program."],
    ["gsa1.jpeg", "Campus documentation from my ambassador term."],
    ["gsa2.jpeg", "A snapshot of our AI literacy and community activities."],
  ]),
  ...slidesFor("Putra Putri Sains Data Speaker", [
    ["pemateri1.jpeg", "Sharing practical advice with Putra Putri Sains Data finalists."],
    ["pemateri2.jpeg", "A moment from the finalist training session."],
    ["pemateri3.jpeg", "Documentation from the finalist mentoring program."],
  ]),
  ...slidesFor("Student Orientation Mentor", [
    ["coach1.jpeg", "Mentoring incoming students during faculty orientation."],
    ["coach2.jpeg", "Documentation from the orientation program."],
  ]),
  ...slidesFor("Group Sharing Spiritual", [
    ["moderator1.jpeg", "Moderating a discussion with students and invited speakers."],
  ]),
  ...slidesFor("Data Science Short Movie", [
    ["sasovi1.jpeg", "Hosting the Data Science Short Movie event."],
  ]),
  ...slidesFor("RELOUD 2025", [
    ["mc1.jpeg", "On stage as a master of ceremonies for RELOUD."],
  ]),
  ...slidesFor("Event Committee", [
    ["eventstaff1.jpeg", "Supporting student events with the organizing committee."],
    ["eventstaff2.jpeg", "A behind-the-scenes moment with the event team."],
  ]),
  ...slidesFor("Group Project", [
    ["grouproject-1.jpeg", "A moment from a collaborative student project."],
    ["grouproject-2.jpeg", "Documentation from our group work."],
    ["grouproject-3.jpeg", "Another snapshot of the project team."],
  ]),
  ...slidesFor("Family", [
    ["family.jpeg", "A personal moment with family."],
  ]),
];

const achievements = [
  ...slidesFor("2nd Place — BRINATHON IRIFair", [
    ["2ndplacebrin-1.jpeg", "Second place in the Earth, Space & Marine Sciences Cluster."],
    ["2ndplacebrin-2.jpeg", "A photo from BRINATHON IRIFair 2026."],
  ]),
  ...slidesFor("1st Runner-Up — Putra Putri Sains Data", [
    ["ppsdwin.jpeg", "Celebrating first runner-up at Putra Putri Sains Data 2025."],
    ["ppsd1.png", "Documentation from Putra Putri Sains Data 2025."],
    ["ppsd3.jpeg", "A moment from the Putra Putri Sains Data program."],
    ["ppsd4.jpeg", "A snapshot from the 2025 competition."],
  ]),
  ...slidesFor("Asah by Dicoding", [
    ["asah-dicoding.jpeg", "Data Science Specialist training through the Asah program."],
  ]),
  ...slidesFor("Data Science Certifications", [
    ["ds1.jpeg", "A certificate from my technical learning portfolio."],
    ["ds2.jpeg", "Documentation of completed coursework."],
    ["ds3.jpeg", "A certificate from my data science training."],
    ["ds4.jpeg", "Another credential from my technical training."],
  ]),
];

export default function Organizations() {
  return (
    <section id="experience" className="bg-[#fff8f0] px-4 pt-5 pb-14 text-[#4b2e2b] md:pt-7 md:pb-20">
      <div className="mx-auto max-w-6xl space-y-12 md:space-y-16">
        <section aria-labelledby="activities-heading">
          <h2 id="activities-heading" className={headingClass}>My Activities</h2>
          <CurvedLensCarousel
            slides={activities}
            labelledBy="activities-heading"
            title="Activities Over the Past Five Years"
            summary="Google Student Ambassador, HIMASADA, internships, competitions, and campus events."
          />
        </section>
        <section aria-labelledby="achievements-heading">
          <h2 id="achievements-heading" className={headingClass}>My Achievements</h2>
          <CurvedLensCarousel
            slides={achievements}
            labelledBy="achievements-heading"
            title="Achievements Over the Past Five Years"
            summary="Competition awards, academic milestones, and data science certifications."
          />
        </section>
      </div>
    </section>
  );
}

const headingClass = "mb-5 text-center text-[clamp(2rem,4vw,3.5rem)] font-semibold tracking-tight max-[767px]:text-[clamp(1.65rem,8vw,2.35rem)]";
