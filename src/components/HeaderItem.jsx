import { NavLink } from "react-router-dom";

function HeaderItem({ name, Icon, path }) {
  return (
    <NavLink
      to={path}
      className={({ isActive }) =>
        `text-white flex items-center gap-3 text-[15px] font-semibold
        cursor-pointer mb-2 transition duration-300
        hover:text-[#02A8E0]
        ${isActive ? "text-[#02A8E0]" : ""}`
      }
    >
      <Icon className="text-xl" />
      {name && <h2>{name}</h2>}
    </NavLink>
  );
}

export default HeaderItem;
