import { content, Lang } from "@/data/portfolio";

interface ResumeDocumentProps {
  resume: (typeof content)[Lang]["resume"];
  borderColor?: string;
}

/**
 * Shared ATS-compliant resume body rendered both inside the interactive CV modal and @media print.
 */
export function ResumeDocument({ resume, borderColor = "#000000" }: ResumeDocumentProps) {
  const dividerStyle = { borderColor };

  return (
    <div className="space-y-4 font-mono text-xs leading-relaxed">
      <div>
        <h4 className="font-black text-base uppercase">ALI ALATAS</h4>
        <p className="font-bold text-xs opacity-90">{resume.headline}</p>
        <p className="opacity-80 mt-1">{resume.locLine}</p>
        <p className="opacity-80">{resume.linkedinLine}</p>
      </div>

      <div className="border-t pt-3" style={dividerStyle}>
        <h5 className="font-black text-xs uppercase mb-1.5">{resume.secEdu}</h5>
        <p className="font-bold">{resume.edu1Title}</p>
        <p className="opacity-85">{resume.edu1Sub}</p>
        <p className="font-bold mt-2">{resume.edu2Title}</p>
        <p className="opacity-85">{resume.edu2Sub}</p>
      </div>

      <div className="border-t pt-3" style={dividerStyle}>
        <h5 className="font-black text-xs uppercase mb-1.5">{resume.secSkills}</h5>
        {resume.skillLines.map((s, idx) => (
          <p key={idx}>
            <span className="font-bold">{s.label}</span> {s.val}
          </p>
        ))}
      </div>

      <div className="border-t pt-3" style={dividerStyle}>
        <h5 className="font-black text-xs uppercase mb-1.5">{resume.secCerts}</h5>
        <ul className="list-disc pl-4 space-y-1 opacity-90">
          {resume.certLines.map((c, idx) => (
            <li key={idx}>{c}</li>
          ))}
        </ul>
      </div>

      <div className="border-t pt-3" style={dividerStyle}>
        <h5 className="font-black text-xs uppercase mb-1.5">{resume.secProjects}</h5>
        <ul className="list-disc pl-4 space-y-1 opacity-90">
          {resume.projectLines.map((p, idx) => (
            <li key={idx}>{p}</li>
          ))}
        </ul>
      </div>

      <div className="border-t pt-3" style={dividerStyle}>
        <h5 className="font-black text-xs uppercase mb-1.5">{resume.secOrg}</h5>
        {resume.orgLines.map((o, idx) => (
          <p key={idx}>
            <span className="font-bold">{o.title}</span> - {o.desc}
          </p>
        ))}
      </div>
    </div>
  );
}
