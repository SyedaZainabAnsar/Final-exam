export default function Header({ available }) {
  return (
    <header className="header">
      <h1>Library Book Manager</h1>
      <span className="badge">{available} available</span>
    </header>
  );
}
