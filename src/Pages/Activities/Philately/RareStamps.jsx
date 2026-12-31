import MasonryGallery from "../../../components/MasonryGallery";

const rareStamps = [
  {
    src: "https://i.ibb.co/XXX/rare-stamp1.jpg",
    title: "Stamp 1",
    description: "Rare stamp issued in 1945.",
  },
  {
    src: "https://i.ibb.co/XXX/rare-stamp2.jpg",
    title: "Stamp 2",
    description: "First issue from Tripura.",
  },
];

export default function RareStamps() {
  return (
    <MasonryGallery
      title="Rare Stamps"
      description="Selected historical and scarce postage stamps preserved from my personal philatelic archive, each marking a distinct chapter in postal history."
      items={rareStamps}
    />
  );
}
