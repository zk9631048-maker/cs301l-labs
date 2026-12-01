import ProfileCard from './ProfileCard';
import styles from './ProfileList.module.css';

function ProfileList({ profiles = [], onContact }) {
  return (
    <section className={styles.grid}>
      {profiles.map((profile, index) => (
        <ProfileCard
          key={profile.id}
          name={profile.name}
          role={profile.role}
          level={profile.level}
          isAvailable={profile.isAvailable}
          skills={profile.skills}
          email={profile.email}
          onContact={onContact}
        >
          {index === 0 && <p>Mentor of the month</p>}
        </ProfileCard>
      ))}
    </section>
  );
}

export default ProfileList;