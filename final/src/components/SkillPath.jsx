/** Plan as a path of stepping stones: start -> skills already known -> skills to learn -> target career. */
export default function SkillPath({ from, to, haveSkills, steps }) {
  return (
    <ol className="path" aria-label="Skill path">
      <li className="stone start">{from}</li>
      {haveSkills.map((s) => (
        <li key={s} className="stone have" title="You already have this skill">{s}</li>
      ))}
      {steps.map((s) => (
        <li key={s.skill} className={`stone ${s.done ? 'done' : 'todo'}`}>{s.skill}</li>
      ))}
      <li className="stone finish">{to}</li>
    </ol>
  )
}
