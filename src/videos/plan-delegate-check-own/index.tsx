import { VideoShell } from "../../components/VideoShell";
import { VIDEO } from "./config";
import { Check } from "./scenes/Check";
import { Delegate } from "./scenes/Delegate";
import { Disagree } from "./scenes/Disagree";
import { Own } from "./scenes/Own";
import { Plan } from "./scenes/Plan";
import { Practice } from "./scenes/Practice";
import { PracticeLoop } from "./scenes/PracticeLoop";
import { Students } from "./scenes/Students";
import { Title } from "./scenes/Title";

export const PlanDelegateCheckOwn = () => (
  <VideoShell
    video={VIDEO}
    components={{
      title: Title,
      practice: Practice,
      plan: Plan,
      delegate: Delegate,
      check: Check,
      own: Own,
      students: Students,
      disagree: Disagree,
      practiceLoop: PracticeLoop,
    }}
  />
);
