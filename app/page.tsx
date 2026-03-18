import { KitShowcase } from "@/components/kit/showcase";
import { selectedKit } from "@/lib/selected-kit";

export default function Home() {
  return <KitShowcase kit={selectedKit} />;
}
