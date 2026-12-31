import { useEffect, useState } from "react";
import { BASE_URL } from "../../../utils/config";
import { Edit2, Trash2, Download, ArrowUp, ArrowDown } from "lucide-react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const swalTheme = Swal.mixin({
  background: "#12151B",
  color: "#F2EFE9",
  customClass: {
    popup: "rounded-xl shadow-2xl border border-[#252A34]",
    title: "font-display text-[#F2EFE9] font-medium",
    htmlContainer: "text-[#B3AFA6]",
    confirmButton:
      "bg-[#C8A25A] text-[#0B0D10] font-semibold px-5 py-2.5 rounded-md hover:bg-[#D9B66F] transition-colors focus:outline-none mx-1",
    cancelButton:
      "bg-[#171B22] text-[#F2EFE9] border border-[#252A34] px-5 py-2.5 rounded-md hover:border-[#C8A25A] transition-colors focus:outline-none mx-1",
  },
  buttonsStyling: false,
  timerProgressBar: true,
});

const Toast = swalTheme.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3000,
  customClass: {
    popup: "bg-[#12151B] text-[#F2EFE9] border border-[#252A34] rounded-lg shadow-xl",
  },
});

const emptyForm = {
  name: "",
  date: "",
  location: "",
  distance: [],
  organizer: "",
  registrationDeadline: "",
  registrationLink: "",
};

const inputClass =
  "w-full rounded-md border border-[#252A34] bg-[#171B22] px-3.5 py-2.5 text-sm text-[#F2EFE9] placeholder-[#7D7A72] focus:border-[#C8A25A] focus:outline-none transition-colors";

export default function RunningEventsUpdate() {
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState({
    name: "",
    location: "",
    type: "",
    distance: "",
  });

  const [sortField, setSortField] = useState("date");
  const [sortOrder, setSortOrder] = useState("asc");

  const [currentPage, setCurrentPage] = useState(1);
  const eventsPerPage = 5;

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${BASE_URL}/events`);
      const data = await res.json();
      const list = Array.isArray(data) ? data : [];
      list.sort((a, b) => new Date(a.date) - new Date(b.date));
      setEvents(list);
    } catch (err) {
      console.error("Error fetching events:", err);
      swalTheme.fire({
        title: "Error",
        text: "Failed to fetch events.",
        icon: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleDistanceChange = (e) => {
    const value = e.target.value;
    setFormData((prev) =>
      prev.distance.includes(value)
        ? { ...prev, distance: prev.distance.filter((d) => d !== value) }
        : { ...prev, distance: [...prev.distance, value] }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!editId) {
        const result = await swalTheme.fire({
          title: "Add New Event?",
          text: "This event will be sent for admin approval.",
          icon: "question",
          showCancelButton: true,
          confirmButtonText: "Yes, add it",
          cancelButtonText: "Cancel",
        });
        if (!result.isConfirmed) return;
      }

      const method = editId ? "PUT" : "POST";
      const url = editId ? `${BASE_URL}/events/${editId}` : `${BASE_URL}/events`;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      Toast.fire({
        icon: "success",
        title: data.message || (editId ? "Event updated." : "Event added."),
      });

      setFormData(emptyForm);
      setEditId(null);
      fetchEvents();
    } catch (err) {
      console.error("Error saving event:", err);
      swalTheme.fire({
        title: "Error",
        text: "Failed to submit event details.",
        icon: "error",
      });
    }
  };

  const handleEdit = (ev) => {
    const source =
      ev.pendingAction === "update" && ev.pendingData ? ev.pendingData : ev;
    setFormData({
      name: source.name || "",
      date: source.date || "",
      location: source.location || "",
      distance: Array.isArray(source.distance)
        ? source.distance
        : source.distance
        ? [source.distance]
        : [],
      organizer: source.organizer || "",
      registrationDeadline: source.registrationDeadline || "",
      registrationLink: source.registrationLink || "",
    });
    setEditId(ev._id);
    swalTheme.fire({
      title: `Edit Event: ${source.name}`,
      text: "Update details in the form and submit for review.",
      icon: "info",
      confirmButtonText: "Got it",
    });
  };

  const requestDelete = async (id) => {
    const result = await swalTheme.fire({
      title: "Delete this event?",
      text: "This request will await admin approval.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Request deletion",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;
    try {
      const res = await fetch(`${BASE_URL}/events/${id}/request`, {
        method: "DELETE",
      });
      const data = await res.json();
      Toast.fire({
        icon: "success",
        title: data.message || "Deletion request sent.",
      });
      fetchEvents();
    } catch (err) {
      console.error(err);
      swalTheme.fire({
        title: "Error",
        text: "Failed to request deletion.",
        icon: "error",
      });
    }
  };

  const getDistanceLabel = (dist) => {
    if (dist === "half") return "21K";
    if (dist === "full") return "42K";
    return String(dist).toUpperCase();
  };

  const handleDownload = async () => {
    const { value: format } = await swalTheme.fire({
      title: "Download Events Data",
      input: "select",
      inputOptions: {
        pdf: "PDF Document",
        xls: "Excel Spreadsheet (.xlsx)",
      },
      inputPlaceholder: "Select file format",
      showCancelButton: true,
      confirmButtonText: "Download",
      cancelButtonText: "Cancel",
    });

    if (!format) return;

    if (format === "pdf") {
      const { jsPDF } = await import("jspdf");
      import("jspdf-autotable").then(() => {
        const doc = new jsPDF();
        doc.setFontSize(14);
        doc.text("Running Events Report", 14, 15);
        doc.autoTable({
          startY: 25,
          head: [["#", "Event Name", "Date", "Location", "Distance", "Organizer"]],
          body: events.map((ev, i) => [
            i + 1,
            ev.name,
            ev.date ? new Date(ev.date).toLocaleDateString("en-GB") : "-",
            ev.location,
            Array.isArray(ev.distance)
              ? ev.distance.map(getDistanceLabel).join(", ")
              : ev.distance,
            ev.organizer || "-",
          ]),
        });
        doc.save("Running_Events.pdf");
      });
    } else if (format === "xls") {
      const XLSX = await import("xlsx");
      const ws = XLSX.utils.json_to_sheet(
        events.map((ev, i) => ({
          SL: i + 1,
          Name: ev.name,
          Date: ev.date ? new Date(ev.date).toLocaleDateString("en-GB") : "-",
          Location: ev.location,
          Distance: Array.isArray(ev.distance)
            ? ev.distance.map(getDistanceLabel).join(", ")
            : ev.distance,
          Organizer: ev.organizer || "-",
          Deadline: ev.registrationDeadline
            ? new Date(ev.registrationDeadline).toLocaleDateString("en-GB")
            : "-",
        }))
      );
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Running Events");
      XLSX.writeFile(wb, "Running_Events.xlsx");
    }

    Toast.fire({
      icon: "success",
      title: `Downloaded as ${format.toUpperCase()}`,
    });
  };

  const filteredEvents = events.filter((ev) => {
    const matchesName = ev.name?.toLowerCase().includes(filter.name.toLowerCase());
    const matchesLocation = ev.location
      ?.toLowerCase()
      .includes(filter.location.toLowerCase());
    const matchesType = filter.type
      ? ev.type?.toLowerCase() === filter.type.toLowerCase()
      : true;
    const matchesDistance = filter.distance
      ? Array.isArray(ev.distance)
        ? ev.distance.includes(filter.distance)
        : ev.distance === filter.distance
      : true;
    return matchesName && matchesLocation && matchesType && matchesDistance;
  });

  const sortedEvents = [...filteredEvents].sort((a, b) => {
    const dateA = new Date(a[sortField]);
    const dateB = new Date(b[sortField]);
    if (isNaN(dateA) || isNaN(dateB)) return 0;
    return sortOrder === "asc" ? dateA - dateB : dateB - dateA;
  });

  const totalPages = Math.max(1, Math.ceil(sortedEvents.length / eventsPerPage));
  const startIndex = (currentPage - 1) * eventsPerPage;
  const currentEvents = sortedEvents.slice(startIndex, startIndex + eventsPerPage);

  return (
    <div className="text-[#F2EFE9]">
      {/* Section Header */}
      <div className="mb-6 pb-4 border-b border-[#252A34]">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F2EFE9]">
            Update Running Events
          </h2>
          <span className="font-mono text-xs tabular-nums text-[#C8A25A]">
            {filteredEvents.length} events
          </span>
        </div>
        <p className="mt-2.5 text-sm sm:text-base text-[#B3AFA6] leading-relaxed max-w-3xl">
          Submit new races, propose edits, or request deletions. Changes are reviewed by an admin before appearing publicly.
        </p>
      </div>

      {/* Add / Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-[#252A34] bg-[#12151B] p-5 sm:p-6 mb-6"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="font-display text-lg font-medium text-[#C8A25A]">
            {editId ? "Edit Event Details" : "Submit New Event"}
          </h3>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setFormData(emptyForm);
              }}
              className="text-xs font-medium text-[#B3AFA6] hover:text-[#F2EFE9] transition-colors"
            >
              Reset form
            </button>
          )}
        </div>

        <div className="grid gap-3.5 grid-cols-1 md:grid-cols-2">
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Event Name"
            required
            className={inputClass}
          />
          <DatePicker
            selected={formData.date ? new Date(formData.date) : null}
            onChange={(date) =>
              setFormData((prev) => ({
                ...prev,
                date: date ? date.toISOString().split("T")[0] : "",
              }))
            }
            placeholderText="Select Event Date"
            required
            dateFormat="dd/MM/yyyy"
            wrapperClassName="w-full"
            className={inputClass}
          />
          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Location"
            required
            className={inputClass}
          />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-md border border-[#252A34] bg-[#171B22] px-3.5 py-2.5 text-sm">
            {["5k", "7k", "8k", "10k", "half", "full"].map((dist) => (
              <label key={dist} className="flex items-center gap-1.5 cursor-pointer text-[#B3AFA6] hover:text-[#F2EFE9]">
                <input
                  type="checkbox"
                  value={dist}
                  checked={formData.distance.includes(dist)}
                  onChange={handleDistanceChange}
                  className="accent-[#C8A25A]"
                />
                <span className="font-mono text-xs tabular-nums">
                  {getDistanceLabel(dist)}
                </span>
              </label>
            ))}
          </div>
          <input
            name="organizer"
            value={formData.organizer}
            onChange={handleChange}
            placeholder="Organizer"
            className={inputClass}
          />
          <DatePicker
            selected={
              formData.registrationDeadline
                ? new Date(formData.registrationDeadline)
                : null
            }
            onChange={(date) =>
              setFormData((prev) => ({
                ...prev,
                registrationDeadline: date ? date.toISOString().split("T")[0] : "",
              }))
            }
            placeholderText="Select Registration Deadline"
            required
            dateFormat="dd/MM/yyyy"
            wrapperClassName="w-full"
            className={inputClass}
          />
        </div>

        <input
          name="registrationLink"
          value={formData.registrationLink}
          required
          onChange={handleChange}
          placeholder="Registration Link (https://...)"
          type="url"
          className={`mt-3.5 ${inputClass}`}
        />

        <div className="mt-5 flex flex-wrap gap-2.5">
          <button
            type="submit"
            className="rounded-md bg-[#C8A25A] px-5 py-2.5 text-sm font-semibold text-[#0B0D10] hover:bg-[#D9B66F] transition-colors whitespace-nowrap"
          >
            {editId ? "Submit Update" : "Add Event"}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setFormData(emptyForm);
              }}
              className="rounded-md border border-[#252A34] bg-[#171B22] px-5 py-2.5 text-sm font-medium text-[#F2EFE9] hover:border-[#C8A25A] transition-colors whitespace-nowrap"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Filter & Sort Bar */}
      <div className="rounded-xl border border-[#252A34] bg-[#12151B] p-4 mb-6 flex flex-col xl:flex-row gap-3 xl:items-center xl:justify-between">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
          <input
            type="text"
            placeholder="Search by name"
            value={filter.name}
            onChange={(e) => setFilter({ ...filter, name: e.target.value })}
            className={inputClass}
          />
          <input
            type="text"
            placeholder="Search by location"
            value={filter.location}
            onChange={(e) => setFilter({ ...filter, location: e.target.value })}
            className={inputClass}
          />
          <select
            value={filter.type}
            onChange={(e) => setFilter({ ...filter, type: e.target.value })}
            className={inputClass}
          >
            <option value="">All Types</option>
            <option value="trail">Trail</option>
            <option value="road">Road</option>
            <option value="fun-run">Fun Run</option>
          </select>
          <select
            value={filter.distance}
            onChange={(e) => setFilter({ ...filter, distance: e.target.value })}
            className={inputClass}
          >
            <option value="">All Distances</option>
            {["5k", "7k", "10k", "half", "full"].map((d) => (
              <option key={d} value={d}>
                {getDistanceLabel(d)}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
          <select
            value={sortField}
            onChange={(e) => setSortField(e.target.value)}
            className={`${inputClass} sm:w-auto`}
          >
            <option value="date">Sort: Event Date</option>
            <option value="registrationDeadline">Sort: Deadline</option>
          </select>

          <button
            type="button"
            onClick={() =>
              setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
            }
            className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#252A34] bg-[#171B22] px-4 py-2.5 text-sm font-medium text-[#C8A25A] hover:border-[#C8A25A] transition-colors whitespace-nowrap shrink-0"
          >
            {sortOrder === "asc" ? <ArrowUp size={15} /> : <ArrowDown size={15} />}
            {sortOrder === "asc" ? "Asc" : "Desc"}
          </button>
        </div>
      </div>

      {/* Events Table */}
      <div className="rounded-xl border border-[#252A34] bg-[#12151B] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-medium text-[#F2EFE9]">
            Upcoming Events
          </h3>
          <button
            type="button"
            onClick={handleDownload}
            disabled={events.length === 0}
            className="inline-flex items-center gap-2 rounded-md border border-[#C8A25A]/50 bg-[#C8A25A]/10 px-4 py-2 text-xs sm:text-sm font-medium text-[#C8A25A] hover:bg-[#C8A25A] hover:text-[#0B0D10] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
          >
            <Download size={15} />
            Download Events
          </button>
        </div>

        {loading ? (
          <div className="py-10 text-center text-sm text-[#B3AFA6]">Loading events…</div>
        ) : filteredEvents.length === 0 ? (
          <div className="py-10 text-center text-sm text-[#7D7A72]">
            No events match your current filters.
          </div>
        ) : (
          <>
            <div className="overflow-x-auto -mx-2 px-2">
              <table className="min-w-[740px] w-full text-left text-sm">
                <thead className="border-b border-[#252A34] text-xs font-medium text-[#C8A25A]">
                  <tr>
                    <th className="py-3 pr-3 font-medium">Sl</th>
                    <th className="py-3 pr-3 font-medium">Event Name</th>
                    <th className="py-3 pr-3 font-medium">Date</th>
                    <th className="py-3 pr-3 font-medium">Location</th>
                    <th className="py-3 pr-3 font-medium">Distance</th>
                    <th className="py-3 pr-3 font-medium">Organizer</th>
                    <th className="py-3 pr-3 font-medium">Deadline</th>
                    <th className="py-3 pl-3 text-center font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#252A34]/70">
                  {currentEvents.map((ev, index) => {
                    const isClosed =
                      ev.registrationDeadline &&
                      new Date(ev.registrationDeadline) < new Date();
                    return (
                      <tr
                        key={ev._id}
                        className="hover:bg-[#171B22]/60 transition-colors"
                      >
                        <td className="py-3.5 pr-3 font-mono text-xs tabular-nums text-[#7D7A72]">
                          {startIndex + index + 1}
                        </td>
                        <td className="py-3.5 pr-3 font-medium">
                          <a
                            href={ev.registrationLink}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#F2EFE9] hover:text-[#C8A25A] underline decoration-[#252A34] hover:decoration-[#C8A25A] underline-offset-4 transition-colors"
                          >
                            {ev.name}
                          </a>
                        </td>
                        <td className="py-3.5 pr-3 font-mono text-xs tabular-nums text-[#B3AFA6] whitespace-nowrap">
                          {ev.date
                            ? new Date(ev.date).toLocaleDateString("en-GB")
                            : "-"}
                        </td>
                        <td className="py-3.5 pr-3 text-[#B3AFA6]">{ev.location}</td>
                        <td className="py-3.5 pr-3 font-mono text-xs tabular-nums text-[#C8A25A] whitespace-nowrap">
                          {Array.isArray(ev.distance)
                            ? ev.distance.map(getDistanceLabel).join(" · ")
                            : ev.distance
                            ? getDistanceLabel(ev.distance)
                            : "-"}
                        </td>
                        <td className="py-3.5 pr-3 text-[#B3AFA6]">
                          {ev.organizer || "-"}
                        </td>
                        <td
                          className={`py-3.5 pr-3 font-mono text-xs tabular-nums whitespace-nowrap ${
                            isClosed ? "text-rose-400 font-medium" : "text-[#B3AFA6]"
                          }`}
                        >
                          {ev.registrationDeadline
                            ? isClosed
                              ? "Closed"
                              : new Date(ev.registrationDeadline).toLocaleDateString(
                                  "en-GB"
                                )
                            : "-"}
                        </td>
                        <td className="py-3.5 pl-3">
                          <div className="flex justify-center items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleEdit(ev)}
                              aria-label={`Edit ${ev.name}`}
                              title="Edit"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#252A34] text-[#B3AFA6] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors"
                            >
                              <Edit2 size={15} />
                            </button>
                            <button
                              type="button"
                              onClick={() => requestDelete(ev._id)}
                              aria-label={`Delete ${ev.name}`}
                              title="Delete"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#252A34] text-[#B3AFA6] hover:border-rose-400/70 hover:text-rose-400 transition-colors"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-5 pt-4 border-t border-[#252A34] flex flex-wrap justify-center items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => prev - 1)}
                  className="rounded-md border border-[#252A34] bg-[#171B22] px-3.5 py-1.5 text-sm font-medium text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Prev
                </button>

                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i + 1}
                    type="button"
                    onClick={() => setCurrentPage(i + 1)}
                    className={`rounded-md px-3.5 py-1.5 font-mono text-xs tabular-nums transition-colors ${
                      currentPage === i + 1
                        ? "bg-[#C8A25A] text-[#0B0D10] font-semibold"
                        : "border border-[#252A34] bg-[#171B22] text-[#B3AFA6] hover:border-[#C8A25A] hover:text-[#F2EFE9]"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                  className="rounded-md border border-[#252A34] bg-[#171B22] px-3.5 py-1.5 text-sm font-medium text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
