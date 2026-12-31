import ShowcaseGallery from "../../../components/ShowcaseGallery";

const awards = [
  {
    src: "https://i.ibb.co.com/F4YBF97H/492826730-10237136838981126-6853411759074102099-n.jpg",
    title: "Best Collection Award",
    description: "Awarded for excellence and curation in coin collecting.",
  },
  {
    src: "https://i.ibb.co.com/35Z6kz2v/496727306-10237355889177244-7968699852891201149-n.jpg",
    title: "Excellence in Numismatics",
    description: "Recognition for dedication and passion in numismatics.",
  },
  {
    src: "https://i.ibb.co.com/b51VCp75/548200591-10239149003643985-7465849428731942176-n.jpg",
    title: "Numismatic Appreciation",
    description: "Honor recognizing contributions to preserving historical currency.",
  },
];

export default function Awards() {
  return (
    <ShowcaseGallery
      title="Awards & Appreciations"
      description="Honors and appreciations received over the years for dedication, curation, and passion in numismatics. Every award reflects a milestone in preserving historical currency."
      items={awards}
      itemLabel="awards"
      imageClassName="object-cover object-top"
    />
  );
}
