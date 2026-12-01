function SkillBadge({ skill, color = '#2563eb' }) {
  const badgeStyle = {
    display: 'inline-block',
    padding: '4px 10px',
    borderRadius: '999px',
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#ffffff',
    backgroundColor: color,
  };

  return <span style={badgeStyle}>{skill}</span>;
}

export default SkillBadge;