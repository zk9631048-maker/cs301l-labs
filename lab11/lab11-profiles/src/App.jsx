import Header from './components/Header';
import Footer from './components/Footer';
import ProfileList from './components/ProfileList';
import { profiles } from './data/profiles';

const currentDate = new Date().toLocaleDateString();
const hour = new Date().getHours();

function App() {
  const name = 'Zain Ul Hassan';
  const department = 'Computer Science';
  const semester = '5th Semester';
  const startYear = 2023;
  const isOpenToWork = true;
  const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Git'];

  const getGraduationYear = (entryYear) => entryYear + 4;

  const aboutStyle = {
    backgroundColor: '#eff6ff',
    padding: '16px',
    borderRadius: '10px',
    maxWidth: '1120px',
    margin: '16px auto',
  };

  const handleContact = (developerName) => {
    alert(`Contacting ${developerName}`);
  };

  return (
    <>
      <Header />

      {/* About Me section demonstrating JSX expressions */}
      <section className="about-me" style={aboutStyle}>
        <h2>About Me</h2>
        <p>
          Name: <strong>{name}</strong> | Department: <strong>{department}</strong> | Semester:{' '}
          <strong>{semester}</strong>
        </p>
        <p>Expected Graduation Year: {getGraduationYear(startYear)}</p>
        <p>Date: {currentDate}</p>
        <p>{hour < 12 ? 'Good morning' : 'Good afternoon'}</p>
        {isOpenToWork && (
          <p style={{ color: '#15803d', fontWeight: '600' }}>Open to work</p>
        )}
        <ul>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <ProfileList profiles={profiles} onContact={handleContact} />

      <Footer />
    </>
  );
}

export default App;