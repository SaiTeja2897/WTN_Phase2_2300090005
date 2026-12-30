function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <p>
        &copy; {currentYear} Student Management System &middot; Wipro TalentNext
        Phase 2 &middot; Built by Basava Sai Teja
      </p>
    </footer>
  );
}

export default Footer;
