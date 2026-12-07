import "./Header.css";

export default function Header({ page, setPage }) {
  return (
    <div className="header">
      <p className="logo">Vlog IT</p>
      <div className="links">
        <a>Search</a>
        <a
          className={page === "login" ? "active" : ""}
          onClick={() => setPage("login")}
        >
          Login
        </a>
        <a
          className={page === "register" ? "active" : ""}
          onClick={() => setPage("register")}
        >
          Register
        </a>
      </div>
    </div>
  );
}