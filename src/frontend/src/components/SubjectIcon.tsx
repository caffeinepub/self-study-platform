import { BookOpen, Calculator, Code2, FlaskConical, Globe } from "lucide-react";
import type { Subject } from "../data/courses";

interface SubjectIconProps {
  subject: Subject;
  className?: string;
}

export function SubjectIcon({
  subject,
  className = "h-5 w-5",
}: SubjectIconProps) {
  switch (subject) {
    case "Math":
      return <Calculator className={className} />;
    case "Science":
      return <FlaskConical className={className} />;
    case "History":
      return <BookOpen className={className} />;
    case "Languages":
      return <Globe className={className} />;
    case "Programming":
      return <Code2 className={className} />;
  }
}
