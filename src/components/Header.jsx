// Header.jsx
// This component shows the title and today's date at the top of the page.

function Header() {
  // Get today's date and turn it into easy-to-read text
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="header">
      <div>
        <h1 className="header-title">Dashboard</h1>
        <p className="header-subtitle">Manage your tasks easily</p>
      </div>
      <p className="header-date">{today}</p>
    </header>
  );
}

export default Header;
