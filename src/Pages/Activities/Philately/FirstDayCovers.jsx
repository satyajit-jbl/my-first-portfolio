import MasonryGallery from "../../../components/MasonryGallery";

const firstDayCovers = [
  {
    src: "https://i.ibb.co/XXX/fdc1.jpg",
    title: "FDC 1",
    description: "First day cover from 1960.",
  },
  {
    src: "https://i.ibb.co/XXX/fdc2.jpg",
    title: "FDC 2",
    description: "Special commemorative cover.",
  },
];

export default function FirstDayCovers() {
  return (
    <MasonryGallery
      title="First Day Covers"
      description="Commemorative envelopes bearing first-day cancellation postmarks, capturing historical milestones and inaugural stamp issues."
      items={firstDayCovers}
    />
  );
}
