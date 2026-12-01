import SkillBadge from './SkillBadge';

function SkillList({ skills = [] }) {
  if (!skills || skills.length === 0) {
    return <p>No skills listed</p>;
  }

  return (
    <ul>
      {skills.map((skill) => (
        <li key={skill}>
          <SkillBadge skill={skill} />
        </li>
      ))}
    </ul>
  );
}

export default SkillList;