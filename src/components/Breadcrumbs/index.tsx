import { NavLink } from "react-router";
import "./index.css";

const Breadcrumbs = () => {
  return (
    <nav className="breadcrumbs">
      <NavLink className="breadcrumb" to="/1" end>
        Page 1
      </NavLink>
      <NavLink className="breadcrumb" to="/2" end>
        Page 2
      </NavLink>
    </nav>
  );
};

export default Breadcrumbs;
