import type { Metadata } from "next";
import { ShowroomFull } from "@/components/showroom/showroom";

export const metadata: Metadata = {
  title: "Showroom",
  description: "Walk the HALFSTITCH virtual store: team kits, office wear and street merch on chrome racks.",
};

export default function ShowroomPage() {
  return (
    <>
      <h1 className="sr-only">The HALFSTITCH Showroom</h1>
      <ShowroomFull />
    </>
  );
}
