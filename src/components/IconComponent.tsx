import { FaReact, FaBell, FaClock } from "react-icons/fa";

export default function IconComponent() {
  return (
    <div className="row" aria-label="icons showcase">
      <FaReact size={28} color="#61dafb" title="React" />
      <FaBell size={24} title="Notifications" />
      <FaClock size={24} title="Idle Timer" />
      <span>Набір іконок з <code>react-icons</code></span>
    </div>
  );
}
