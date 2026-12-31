import ShowcaseGallery from "../../../components/ShowcaseGallery";

const awards = [
  {
    src: "https://i.ibb.co.com/tPQ4Q3JF/Certificate-Moheshkhali-Island-Half-Marathon-2025-page-0001.jpg",
    title: "Moheshkhali Island Half Marathon 2025",
    year: "2025",
    description: "Finisher certificate · September 12, 2025",
  },
  {
    src: "https://i.ibb.co.com/XxPnDD2b/Medal.jpg",
    title: "Moheshkhali Island Half Marathon 2025",
    year: "2025",
    description: "Finisher medal · September 12, 2025",
  },
  {
    src: "https://i.ibb.co.com/pvYbLLhh/431755392-10232713341836462-2613566074494506479-n.jpg",
    title: "BYLC Running with Purpose 2024",
    year: "2024",
    description: "Event recognition · March 08, 2024",
  },
  {
    src: "https://i.ibb.co.com/TB3Kc36t/BYLC-7-5-Marathon-Run-Certificate-page-0001.jpg",
    title: "BYLC Running with Purpose 2024",
    year: "2024",
    description: "Finisher certificate · March 08, 2024",
  },
  {
    src: "https://i.ibb.co.com/ZzHS675x/c3-fb.jpg",
    title: "Cox's Bazar Run 2025",
    year: "2025",
    description: "Event highlight · April 19, 2025",
  },
  {
    src: "https://i.ibb.co.com/LwbsZr1/C4-fb.jpg",
    title: "Cox's Bazar Run 2025",
    year: "2025",
    description: "Medal & finish · April 19, 2025",
  },
  {
    src: "https://i.ibb.co.com/hJccYFLs/G-10562-page-0001.jpg",
    title: "CU Runners 10K 2025",
    year: "2025",
    description: "Finisher certificate · March 25, 2025",
  },
  {
    src: "https://i.ibb.co.com/WW16G8WS/Whats-App-Image-2025-05-11-at-23-40-29-cc99b522.jpg",
    title: "CU Runners 10K 2025",
    year: "2025",
    description: "Finisher medal · March 25, 2025",
  },
  {
    src: "https://i.ibb.co.com/KpCfGcTx/509230803-10237935168098855-3765548201291825629-n.jpg",
    title: "Joy Bangla Marathon",
    year: "2024",
    description: "Finisher medal · June 07, 2024",
  },
  {
    src: "https://i.ibb.co.com/ns26YQq1/Joy-Bangla-Half-Marathon-Certificate.jpg",
    title: "Joy Bangla Marathon",
    year: "2024",
    description: "Half marathon certificate · June 07, 2024",
  },
  {
    src: "https://i.ibb.co.com/KjYd2Wn6/UCR.jpg",
    title: "UCR Summer 10KM Run 2024",
    year: "2024",
    description: "Event recognition · July 19, 2024",
  },
  {
    src: "https://i.ibb.co.com/xtz79bWS/UCR.jpg",
    title: "UCR Summer 10KM Run 2024",
    year: "2024",
    description: "Finisher certificate · July 19, 2024",
  },
];

export default function MarathonAwards() {
  return (
    <ShowcaseGallery
      title="Awards & Appreciations"
      description="Certificates and finisher medals earned across half marathons, 10K runs, and community races—each marking a milestone of discipline, endurance, and consistency."
      items={awards}
      itemLabel="awards"
      imageClassName="object-contain p-2 bg-[#0E1116]"
    />
  );
}
