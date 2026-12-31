import MasonryGallery from "../../../components/MasonryGallery";

const expoVisits = [
  {
    src: "https://i.ibb.co/XXX/expo1.jpg",
    title: "Philatelic Expo 2022",
    description: "Visited Philatelic Expo 2022 to explore rare commemorative stamp issues.",
  },
  {
    src: "https://i.ibb.co/XXX/expo2.jpg",
    title: "Rare Stamps Exhibition",
    description: "Exhibition showcase featuring historical postal covers and classic stamps.",
  },
];

export default function ExpoVisit() {
  return (
    <MasonryGallery
      title="Expo Visit Gallery"
      description="Photographs of philatelic exhibitions and stamp fairs I have visited, celebrating rare issues, postal history, and fellow collectors."
      items={expoVisits}
    />
  );
}
