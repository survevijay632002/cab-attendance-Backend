import { useState } from "react";
import {
  Search,
  MapPin,
  User,
  Car,
  CheckCircle2,
  XCircle,
  Menu,
  X,
  UserPlus,
  ShieldCheck,
  Users,
  IndianRupee,
  Settings,
  LogOut,
} from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useNavigate } from "react-router-dom";

// कॅबचा डेटा (Latitude/Longitude सह)
const initialCabs = [
  {
    id: 1,
    carNumber: "MH 12 AB 1234",
    ownerName: "Rahul Sharma",
    isActive: true,
    route: "Kothrud to Hinjewadi",
    lat: 18.5074,
    lng: 73.8077,
  },
  {
    id: 2,
    carNumber: "MH 14 XY 5678",
    ownerName: "Amit Patel",
    isActive: true,
    route: "Wakad to Magarpatta",
    lat: 18.5983,
    lng: 73.762,
  },
  {
    id: 3,
    carNumber: "MH 12 CD 9012",
    ownerName: "Suresh Kumar",
    isActive: false,
    route: "Pimpri to Baner",
    lat: 18.6298,
    lng: 73.7997,
  },
  {
    id: 4,
    carNumber: "MH 14 EF 3456",
    ownerName: "Vikas Singh",
    isActive: true,
    route: "Katraj to Kharadi",
    lat: 18.453,
    lng: 73.866,
  },
];

// Custom Car Icon
const carIcon = L.divIcon({
  className: "custom-car-icon",
  html: `<div style="background-color: #059669; color: white; width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 3px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>
  </div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

// Sidebar menu items
const menuItems = [
  { key: "add-driver", label: "Add Driver", icon: UserPlus },
  { key: "add-role", label: "Add Role to User", icon: ShieldCheck },
  { key: "users", label: "User List", icon: Users },
  { key: "billing", label: "Billing / Collection", icon: IndianRupee },
  { key: "settings", label: "Settings", icon: Settings },
] as const;

type MenuKey = (typeof menuItems)[number]["key"];

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");
  const [selectedCab, setSelectedCab] = useState<number | null>(null);

  // Sidebar state
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey>("users");

  const filteredCabs = initialCabs.filter((cab) => {
    const matchesSearch =
      cab.carNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cab.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cab.route.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filter === "all"
        ? true
        : filter === "active"
          ? cab.isActive
          : !cab.isActive;
    return matchesSearch && matchesFilter;
  });

  const navigate = useNavigate();
  const handleMenuClick = (key: MenuKey) => {
    setActiveMenu(key);
    setSidebarOpen(false); // mobile मध्ये click केल्यावर बंद
    navigate(`/${key}`);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-6 flex flex-col">
      {/* ============ SIDEBAR + OVERLAY ============ */}
      {/* Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 transition-opacity"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Car className="w-5 h-5 text-emerald-600" />
            <span className="font-bold text-gray-800">Cab Admin</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-1.5 rounded-md hover:bg-gray-100 text-gray-500"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sidebar Nav */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {menuItems.map(({ key, label, icon: Icon }) => {
            const isActive = activeMenu === key;
            return (
              <button
                key={key}
                onClick={() => handleMenuClick(key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${isActive ? "text-emerald-600" : "text-gray-400"}`}
                />
                {label}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-gray-100">
          <button
            onClick={() => {
              // TODO: logout logic
              setSidebarOpen(false);
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* ============ MAIN CONTENT ============ */}

      {/* Header + Burger + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {/* Burger Button */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg bg-white border border-gray-200 shadow-sm hover:bg-gray-50 text-gray-700"
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-gray-800">Live Dashboard</h1>
            <p className="text-sm text-gray-500">
              Track your cabs in real-time
            </p>
          </div>
        </div>

        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by Car No, Owner, or Route..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm"
          />
        </div>
      </div>

      {/* Grid: Left = Cab List, Right = Live Map */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Cab List Table */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-800">Registered Cabs</h2>
            <div className="flex gap-1">
              {(["all", "active", "inactive"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-1 rounded-md text-xs font-medium capitalize transition ${
                    filter === f
                      ? "bg-emerald-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 font-semibold">Car No</th>
                  <th className="py-3 px-4 font-semibold">Owner</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold">Route</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {filteredCabs.map((cab) => (
                  <tr
                    key={cab.id}
                    onClick={() => setSelectedCab(cab.id)}
                    className={`cursor-pointer transition hover:bg-emerald-50/50 ${
                      selectedCab === cab.id ? "bg-emerald-50" : ""
                    }`}
                  >
                    <td className="py-3 px-4 font-medium text-gray-900">
                      <div className="flex items-center gap-2">
                        <Car className="w-4 h-4 text-emerald-600" />
                        {cab.carNumber}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-700">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        {cab.ownerName}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                          cab.isActive
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-red-50 text-red-700 border border-red-200"
                        }`}
                      >
                        {cab.isActive ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <XCircle className="w-3 h-3" />
                        )}
                        {cab.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                        {cab.route}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Live Map */}
        <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col min-h-[400px]">
          <div className="p-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-600" /> Live Map
            </h2>
          </div>
          <div className="flex-1 relative z-0">
            <MapContainer
              center={[18.5204, 73.8567]}
              zoom={12}
              style={{ height: "100%", width: "100%", minHeight: "400px" }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {filteredCabs.map((cab) => (
                <Marker
                  key={cab.id}
                  position={[cab.lat, cab.lng]}
                  icon={carIcon}
                >
                  <Popup>
                    <div className="text-sm">
                      <strong className="block text-gray-800">
                        {cab.carNumber}
                      </strong>
                      <span className="text-gray-600">{cab.ownerName}</span>
                      <br />
                      <span className="text-xs text-gray-500">{cab.route}</span>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
