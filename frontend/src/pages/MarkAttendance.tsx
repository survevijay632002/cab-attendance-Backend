import { useState } from "react";
import {
  Search,
  MapPin,
  User,
  Car,
  CheckCircle2,
  XCircle,
  CalendarCheck,
} from "lucide-react";

// Dummy Data
const initialCabs = [
  {
    id: 1,
    carNumber: "MH 12 AB 1234",
    ownerName: "Rahul Sharma",
    isActive: true,
    route: "Kothrud to Hinjewadi Phase 1",
  },
  {
    id: 2,
    carNumber: "MH 14 XY 5678",
    ownerName: "Amit Patel",
    isActive: true,
    route: "Wakad to Magarpatta",
  },
  {
    id: 3,
    carNumber: "MH 12 CD 9012",
    ownerName: "Suresh Kumar",
    isActive: false,
    route: "Pimpri to Baner",
  },
  {
    id: 4,
    carNumber: "MH 14 EF 3456",
    ownerName: "Vikas Singh",
    isActive: true,
    route: "Katraj to Kharadi",
  },
  {
    id: 5,
    carNumber: "MH 12 GH 7890",
    ownerName: "Anil Deshmukh",
    isActive: false,
    route: "Shivajinagar to Hadapsar",
  },
];

const MarkAttendance = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");

  // Attendance state (id -> 'present' | 'absent' | null)
  const [attendance, setAttendance] = useState<
    Record<number, "present" | "absent" | null>
  >({});

  // Search आणि Filter Logic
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

  // Attendance Mark करण्याचे फंक्शन
  const handleMarkAttendance = (id: number, status: "present" | "absent") => {
    setAttendance((prev) => ({
      ...prev,
      [id]: status,
    }));
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <CalendarCheck className="w-6 h-6 text-emerald-600" />
            Mark Attendance
          </h1>
          <p className="text-sm text-gray-500">
            Select cab and mark today's attendance
          </p>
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

      {/* Filter Buttons */}
      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={() => setFilter("all")}
          className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${
            filter === "all"
              ? "bg-emerald-600 text-white"
              : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
          }`}
        >
          All Cabs ({initialCabs.length})
        </button>
        <button
          onClick={() => setFilter("active")}
          className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${
            filter === "active"
              ? "bg-emerald-600 text-white"
              : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
          }`}
        >
          Active
        </button>
        <button
          onClick={() => setFilter("inactive")}
          className={`px-4 py-1.5 rounded-md text-sm font-medium transition ${
            filter === "inactive"
              ? "bg-emerald-600 text-white"
              : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
          }`}
        >
          Inactive
        </button>
      </div>

      {/* Cab List Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100/80 border-b border-gray-200 text-gray-600 text-xs uppercase tracking-wider">
                <th className="py-3.5 px-6 font-semibold">Car Number</th>
                <th className="py-3.5 px-6 font-semibold">Owner Name</th>
                <th className="py-3.5 px-6 font-semibold">Status</th>
                <th className="py-3.5 px-6 font-semibold">Route Location</th>
                <th className="py-3.5 px-6 font-semibold text-right">
                  Mark Attendance
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-sm">
              {filteredCabs.length > 0 ? (
                filteredCabs.map((cab) => {
                  const currentStatus = attendance[cab.id];

                  return (
                    <tr key={cab.id} className="hover:bg-gray-50 transition">
                      {/* Car Number */}
                      <td className="py-4 px-6 font-medium text-gray-900">
                        <div className="flex items-center gap-2">
                          <Car className="w-4 h-4 text-emerald-600" />
                          {cab.carNumber}
                        </div>
                      </td>

                      {/* Owner */}
                      <td className="py-4 px-6 text-gray-700">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-gray-400" />
                          {cab.ownerName}
                        </div>
                      </td>

                      {/* Active Status */}
                      <td className="py-4 px-6">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                            cab.isActive
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-red-50 text-red-700 border border-red-200"
                          }`}
                        >
                          {cab.isActive ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" /> Active
                            </>
                          ) : (
                            <>
                              <XCircle className="w-3.5 h-3.5" /> Inactive
                            </>
                          )}
                        </span>
                      </td>

                      {/* Route */}
                      <td className="py-4 px-6 text-gray-600">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                          {cab.route}
                        </div>
                      </td>

                      {/* Mark Attendance Buttons */}
                      <td className="py-4 px-6 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            onClick={() =>
                              handleMarkAttendance(cab.id, "present")
                            }
                            disabled={!cab.isActive}
                            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                              currentStatus === "present"
                                ? "bg-emerald-600 text-white"
                                : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200"
                            } disabled:opacity-40 disabled:cursor-not-allowed`}
                          >
                            Present
                          </button>
                          <button
                            onClick={() =>
                              handleMarkAttendance(cab.id, "absent")
                            }
                            disabled={!cab.isActive}
                            className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                              currentStatus === "absent"
                                ? "bg-red-600 text-white"
                                : "bg-red-50 text-red-700 hover:bg-red-100 border border-red-200"
                            } disabled:opacity-40 disabled:cursor-not-allowed`}
                          >
                            Absent
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-gray-500">
                    No cabs found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MarkAttendance;
