import type { Project } from "@/lib/data";
import Lamp from "./lamp";
import Life from "./life";
import Perch from "./perch";
import Tazyy from "./tazyy";
import ThatClip from "./thatclip";
import Trudy from "./trudy";
import Voice from "./voice";
import Wherezit from "./wherezit";

export type ToyProps = { active: boolean; ink: string };

const toys = { tazyy: Tazyy, thatclip: ThatClip, wherezit: Wherezit, voice: Voice, lamp: Lamp, life: Life, perch: Perch, trudy: Trudy };

export default function Toy({ project, active }: { project: Project; active: boolean }) {
  if (!project.toy) return null;
  const Piece = toys[project.toy];
  return <Piece active={active} ink={project.world.ink} />;
}
