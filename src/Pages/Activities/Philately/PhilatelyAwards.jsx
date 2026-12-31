import ShowcaseGallery from "../../../components/ShowcaseGallery";

const awards = [
  {
    src: "https://i.ibb.co/XXX/award1.jpg",
    title: "Best Exhibit 2021",
    year: "2021",
    description: "Recognized for exhibit presentation and curation.",
  },
  {
    src: "https://i.ibb.co/XXX/award2.jpg",
    title: "Philatelic Society Recognition",
    year: "2022",
    description: "Appreciation awarded by the Philatelic Society.",
  },
];

export default function PhilatelyAwards() {
  return (
    <ShowcaseGallery
      title="Awards & Appreciation"
      description="Honors, certificates, and appreciations received for philatelic exhibitions and postal history curation."
      items={awards}
      itemLabel="awards"
      imageClassName="object-cover object-top"
    />
  );
}
