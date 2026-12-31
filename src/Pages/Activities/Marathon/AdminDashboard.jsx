import { useEffect, useState, useCallback } from "react";
import { BASE_URL } from "../../../utils/config";
import { Lock, RefreshCw, Check, X } from "lucide-react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

const swalWithTheme = Swal.mixin({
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
});

const Toast = swalWithTheme.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
  customClass: {
    popup: "bg-[#12151B] text-[#F2EFE9] border border-[#252A34] rounded-lg shadow-xl",
  },
});

const formatDistance = (val) => {
  if (Array.isArray(val)) return val.join(", ");
  if (typeof val === "string") return val;
  return "-";
};

const getRequestDate = (item) =>
  item.requestedAt ? new Date(item.requestedAt).toLocaleString() : "-";

const actionMeta = {
  create: {
    label: "New Event Pending Approval",
    tone: "text-emerald-400",
  },
  update: {
    label: "Event Update Pending Approval",
    tone: "text-[#C8A25A]",
  },
  delete: {
    label: "Deletion Request Pending Approval",
    tone: "text-rose-400",
  },
};

export default function AdminDashboard() {
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(false);
  const [needsAuth, setNeedsAuth] = useState(false);

  const showAlert = (title, text, icon = "info", timer = 3000) => {
    swalWithTheme.fire({
      title,
      text,
      icon,
      timer,
      showConfirmButton: false,
      timerProgressBar: true,
      position: "center",
    });
  };

  const confirmAction = async (type) => {
    const res = await swalWithTheme.fire({
      title: type === "approve" ? "Approve Event?" : "Reject Event?",
      text:
        type === "approve"
          ? "Are you sure you want to approve this pending action?"
          : "Are you sure you want to reject this pending action?",
      icon: type === "approve" ? "question" : "warning",
      showCancelButton: true,
      confirmButtonText: type === "approve" ? "Yes, Approve" : "Yes, Reject",
      cancelButtonText: "Cancel",
    });
    return res.isConfirmed;
  };

  const promptPassword = useCallback(async () => {
    const result = await swalWithTheme.fire({
      title: "Enter Admin Password",
      input: "password",
      inputPlaceholder: "Enter your admin secret",
      showCancelButton: true,
      confirmButtonText: "Unlock",
      cancelButtonText: "Cancel",
    });
    return result.value || null;
  }, []);

  const fetchPending = useCallback(async () => {
    setLoading(true);
    try {
      let adminPwd = sessionStorage.getItem("admin_pwd") || null;
      if (!adminPwd) {
        adminPwd = await promptPassword();
        if (!adminPwd) {
          setNeedsAuth(true);
          setLoading(false);
          return;
        }
        sessionStorage.setItem("admin_pwd", adminPwd);
      }

      const res = await fetch(`${BASE_URL}/events/pending`, {
        headers: { "x-admin-secret": adminPwd },
      });

      if (res.status === 403) {
        sessionStorage.removeItem("admin_pwd");
        setNeedsAuth(true);
        showAlert("Access Denied", "Incorrect admin password.", "error");
        setLoading(false);
        return;
      }

      const data = await res.json();
      setPending(Array.isArray(data) ? data : []);
      setNeedsAuth(false);
    } catch (err) {
      console.error(err);
      showAlert("Error", "Failed to load pending items.", "error");
    } finally {
      setLoading(false);
    }
  }, [promptPassword]);

  useEffect(() => {
    fetchPending();
  }, [fetchPending]);

  const handleAction = async (id, type) => {
    const confirmed = await confirmAction(type);
    if (!confirmed) return;

    const pwd = sessionStorage.getItem("admin_pwd") || (await promptPassword());
    if (!pwd) return;

    const isApprove = type === "approve";
    try {
      const res = await fetch(
        `${BASE_URL}/events/${id}/${isApprove ? "approve" : "reject"}`,
        {
          method: isApprove ? "PUT" : "DELETE",
          headers: { "x-admin-secret": pwd },
        }
      );

      if (res.status === 403) {
        sessionStorage.removeItem("admin_pwd");
        setNeedsAuth(true);
        Toast.fire({ icon: "error", title: "Incorrect password." });
        return;
      }

      const data = await res.json();
      Toast.fire({
        icon: isApprove ? "success" : "warning",
        title:
          data.message ||
          (isApprove ? "Event approved successfully." : "Event rejected."),
      });
      fetchPending();
    } catch (err) {
      console.error(err);
      Toast.fire({
        icon: "error",
        title: isApprove ? "Failed to approve event." : "Failed to reject event.",
      });
    }
  };

  const renderChangeRow = (label, oldValue, newValue) => {
    if (oldValue === newValue) return null;
    return (
      <tr className="border-t border-[#252A34]/70">
        <td className="py-2 pr-4 font-medium text-[#F2EFE9]">{label}</td>
        <td className="py-2 pr-4 text-rose-400/90 line-through">{oldValue || "-"}</td>
        <td className="py-2 text-emerald-400">{newValue || "-"}</td>
      </tr>
    );
  };

  return (
    <div className="text-[#F2EFE9]">
      {/* Section Header */}
      <div className="mb-6 pb-4 border-b border-[#252A34]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F2EFE9]">
              Admin — Pending Actions
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#B3AFA6] leading-relaxed max-w-2xl">
              Review, approve, or reject submitted running event creations, updates, and deletion requests.
            </p>
          </div>
          <button
            type="button"
            onClick={fetchPending}
            className="inline-flex items-center gap-2 rounded-md border border-[#252A34] bg-[#12151B] px-4 py-2 text-sm font-medium text-[#F2EFE9] hover:border-[#C8A25A] hover:text-[#C8A25A] transition-colors whitespace-nowrap"
          >
            {needsAuth ? <Lock size={15} /> : <RefreshCw size={15} />}
            {needsAuth ? "Unlock Admin" : "Refresh"}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="rounded-xl border border-[#252A34] bg-[#12151B] p-10 text-center text-sm text-[#B3AFA6]">
          Loading pending actions…
        </div>
      ) : needsAuth ? (
        <div className="rounded-xl border border-[#252A34] bg-[#12151B] p-10 text-center">
          <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C8A25A]/30 bg-[#C8A25A]/10 text-[#C8A25A]">
            <Lock size={18} />
          </div>
          <p className="font-display text-xl text-[#F2EFE9]">Admin Access Required</p>
          <p className="mt-1.5 text-sm text-[#7D7A72]">
            Enter the admin password to review pending event requests.
          </p>
          <button
            type="button"
            onClick={fetchPending}
            className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#C8A25A] px-5 py-2.5 text-sm font-semibold text-[#0B0D10] hover:bg-[#D9B66F] transition-colors"
          >
            Enter Password
          </button>
        </div>
      ) : pending.length === 0 ? (
        <div className="rounded-xl border border-[#252A34] bg-[#12151B] p-10 text-center">
          <p className="font-display text-xl text-[#F2EFE9]">All Caught Up</p>
          <p className="mt-1.5 text-sm text-[#7D7A72]">
            There are no pending event actions awaiting review.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {pending.map((item) => {
            const action = item.pendingAction;
            const meta = actionMeta[action] || {
              label: "Pending Action",
              tone: "text-[#C8A25A]",
            };
            const oldData = item;
            const newData = item.pendingData || {};

            return (
              <article
                key={item._id}
                className="rounded-xl border border-[#252A34] bg-[#12151B] p-5 sm:p-6"
              >
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#252A34]/70">
                  <h3 className={`font-display text-lg sm:text-xl font-medium ${meta.tone}`}>
                    {meta.label}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-[#7D7A72]">
                    {getRequestDate(item)}
                  </span>
                </div>

                <p className="mb-4 font-mono text-xs text-[#7D7A72] break-all">
                  ID: {item._id}
                </p>

                {action === "create" && (
                  <div className="rounded-lg bg-[#171B22] p-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
                    <p>
                      <span className="text-[#7D7A72]">Name: </span>
                      <span className="text-[#F2EFE9]">{newData.name || "-"}</span>
                    </p>
                    <p>
                      <span className="text-[#7D7A72]">Date: </span>
                      <span className="font-mono text-xs tabular-nums text-[#F2EFE9]">
                        {newData.date || "-"}
                      </span>
                    </p>
                    <p>
                      <span className="text-[#7D7A72]">Location: </span>
                      <span className="text-[#F2EFE9]">{newData.location || "-"}</span>
                    </p>
                    <p>
                      <span className="text-[#7D7A72]">Distance: </span>
                      <span className="font-mono text-xs tabular-nums text-[#C8A25A]">
                        {formatDistance(newData.distance)}
                      </span>
                    </p>
                    <p>
                      <span className="text-[#7D7A72]">Organizer: </span>
                      <span className="text-[#F2EFE9]">{newData.organizer || "-"}</span>
                    </p>
                  </div>
                )}

                {action === "update" && (
                  <div className="rounded-lg bg-[#171B22] p-4 overflow-x-auto">
                    <p className="text-xs font-medium text-[#C8A25A] mb-3">
                      Update Summary (Before → After)
                    </p>
                    <table className="min-w-[460px] w-full text-left text-sm">
                      <thead className="text-xs text-[#7D7A72]">
                        <tr>
                          <th className="pb-2 pr-4 font-medium">Field</th>
                          <th className="pb-2 pr-4 font-medium">Before</th>
                          <th className="pb-2 font-medium">After</th>
                        </tr>
                      </thead>
                      <tbody>
                        {renderChangeRow("Name", oldData.name, newData.name)}
                        {renderChangeRow("Date", oldData.date, newData.date)}
                        {renderChangeRow("Location", oldData.location, newData.location)}
                        {renderChangeRow(
                          "Distance",
                          formatDistance(oldData.distance),
                          formatDistance(newData.distance)
                        )}
                        {renderChangeRow("Organizer", oldData.organizer, newData.organizer)}
                        {renderChangeRow(
                          "Deadline",
                          oldData.registrationDeadline,
                          newData.registrationDeadline
                        )}
                      </tbody>
                    </table>
                  </div>
                )}

                {action === "delete" && (
                  <div className="rounded-lg border border-rose-500/25 bg-rose-950/20 p-4 text-sm">
                    <p className="font-medium text-rose-400 mb-2">
                      This event will be permanently deleted:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[#B3AFA6]">
                      <p>Name: {oldData.name || "-"}</p>
                      <p>Date: {oldData.date || "-"}</p>
                      <p>Location: {oldData.location || "-"}</p>
                      <p>Distance: {formatDistance(oldData.distance)}</p>
                      <p>Organizer: {oldData.organizer || "-"}</p>
                    </div>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleAction(item._id, "approve")}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#C8A25A] px-4 py-2 text-sm font-semibold text-[#0B0D10] hover:bg-[#D9B66F] transition-colors"
                  >
                    <Check size={16} />
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction(item._id, "reject")}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#252A34] bg-[#171B22] px-4 py-2 text-sm font-medium text-rose-400 hover:border-rose-400/70 transition-colors"
                  >
                    <X size={16} />
                    Reject
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
