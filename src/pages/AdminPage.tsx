import { useState } from "react";
import { Link } from "react-router";
import Header from "@/components/Header";
import { trpc } from "@/providers/trpc";
import { fmtTime, SERVICES_ES } from "@contracts/booking";

export default function AdminPage() {
  const [keyInput, setKeyInput] = useState("");
  const [key, setKey] = useState<string | null>(null);

  const list = trpc.booking.list.useQuery({ key: key! }, { enabled: !!key, retry: false });
  const setStatus = trpc.booking.setStatus.useMutation({
    onSuccess: () => list.refetch(),
  });

  const unauthorized = list.error?.data?.code === "UNAUTHORIZED";

  return (
    <div>
      <Header home={false} />
      <main className="admin-page">
        <h1 className="serif">Bookings</h1>
        {!key || unauthorized ? (
          <form
            className="bk-form admin-login"
            onSubmit={(e) => { e.preventDefault(); setKey(keyInput); }}
          >
            <label>
              Admin key
              <input
                type="password"
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                autoFocus
              />
            </label>
            {unauthorized && <p className="bk-err" role="alert">Wrong key — try again.</p>}
            <button className="btn btn-dark" type="submit">View bookings</button>
            <p className="bk-note"><Link to="/">← Back to site</Link></p>
          </form>
        ) : (
          <>
            {list.isLoading && <p>Loading…</p>}
            {list.data && list.data.length === 0 && <p>No bookings yet.</p>}
            {list.data && list.data.length > 0 && (
              <div className="bk-table-wrap">
                <table className="bk-table">
                  <thead>
                    <tr>
                      <th>Date</th><th>Time</th><th>Name</th><th>Phone</th>
                      <th>Service</th><th>Notes</th><th>Status</th><th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {list.data.map((b) => (
                      <tr key={b.id}>
                        <td>{b.date}</td>
                        <td>{fmtTime(b.time)}</td>
                        <td>{b.name}</td>
                        <td><a href={`tel:${b.phone}`}>{b.phone}</a></td>
                        <td>{b.lang === "es" ? SERVICES_ES[b.service] ?? b.service : b.service}</td>
                        <td className="bk-notes">{b.notes}</td>
                        <td><span className={`bk-status ${b.status}`}>{b.status}</span></td>
                        <td className="bk-actions">
                          {b.status !== "confirmed" && (
                            <button type="button" onClick={() => setStatus.mutate({ key, id: b.id, status: "confirmed" })}>Confirm</button>
                          )}
                          {b.status !== "cancelled" && (
                            <button type="button" onClick={() => setStatus.mutate({ key, id: b.id, status: "cancelled" })}>Cancel</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
