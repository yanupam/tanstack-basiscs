import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header>
      <nav>
        <Link to="/">Home</Link>
        {" | "}
        <Link to="/fetchold">Fetch (old)</Link>
        {" | "}
        <Link to="/fetchrq">Fetch (React Query)</Link>
      </nav>
    </header>
  );
};

export default Header;
