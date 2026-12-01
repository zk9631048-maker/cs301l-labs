const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer>
      <p>&copy; {currentYear} Developer Profiles</p>
    </footer>
  );
}

export default Footer;