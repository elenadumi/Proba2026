import "./Header.css";

export default function Header() {
  return (
    <div className="header">
      <p className="logo">Vlog IT</p>
      <div className="links">
        <a>Search</a>
        <a>Login</a>
        <a className="active">Register</a>
      </div>
    </div>
  );
}