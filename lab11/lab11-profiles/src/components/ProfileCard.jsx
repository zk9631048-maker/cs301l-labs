import SkillList from './SkillList';
import styles from './ProfileCard.module.css';

function ProfileCard({
  name,
  role,
  level = 0,
  isAvailable = true,
  skills = [],
  email,
  children,
  onContact,
}) {
  const clampedLevel = Math.max(0, Math.min(100, Number(level) || 0));
  const statusClass = `${styles.statusBadge} ${
    isAvailable ? styles.available : styles.unavailable
  }`;

  return (
    <article className={styles.card}>
      <div className={styles.headerRow}>
        <h3 className={styles.name}>{name}</h3>
        <span className={statusClass}>{isAvailable ? 'Available' : 'Not available'}</span>
      </div>
      <p className={styles.role}>{role}</p>
      <p className={styles.levelText}>Level: {clampedLevel}%</p>
      <div className={styles.barTrack}>
        <div
          className={styles.barFill}
          style={{
            width: `${clampedLevel}%`,
          }}
        />
      </div>
      <div className={styles.skillsBlock}>
        <strong>Skills:</strong>
        <SkillList skills={skills} />
      </div>
      {children}
      <p className={styles.email}>Email: {email}</p>
      <button
        type="button"
        className={styles.contactBtn}
        onClick={() => onContact && onContact(name)}
      >
        Contact
      </button>
    </article>
  );
}

export default ProfileCard;