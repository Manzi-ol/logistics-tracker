"use client";

import { useEffect, useState } from "react";
import { SEED_SHIPMENTS, STATUSES, advance, etaDays, findByCode, makeCode, nextCode, statusIndex } from "@/lib/logic";

export default function Page() {
  const [shipments, setShipments] = useState(SEED_SHIPMENTS);
  const [form, setForm] = useState({ origin: "Kigali", destination: "Rubavu", distance: 155 });
  const [query, setQuery] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("shipments");
    if (raw) setShipments(JSON.parse(raw));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("shipments", JSON.stringify(shipments));
  }, [shipments, ready]);

  const found = query ? findByCode(shipments, query) : null;

  function create(event) {
    event.preventDefault();
    const sequence = nextCode(shipments);
    const shipment = {
      code: makeCode(form.origin, form.destination, sequence),
      origin: form.origin, destination: form.destination,
      distance: Number(form.distance), status: "created", created: new Date().toISOString().slice(0, 10)
    };
    setShipments([shipment, ...shipments]);
    setQuery(shipment.code);
  }

  function move(code) {
    setShipments(shipments.map((shipment) => shipment.code === code ? { ...shipment, status: advance(shipment.status) } : shipment));
  }

  return (
    <div>
      <header className="top"><span className="brand">Logistics</span><nav><a href="#new">New shipment</a><a href="#track">Track</a></nav></header>
      <main className="wrap">
        <h1>Shipment tracker</h1>
        <p className="muted">Create a consignment, share the code, follow the timeline.</p>

        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(330px,1fr))" }}>
          <form className="card" id="new" onSubmit={create}>
            <h2>New shipment</h2>
            <div className="row">
              <div><label>From</label><input value={form.origin} onChange={(event) => setForm({ ...form, origin: event.target.value })} required /></div>
              <div><label>To</label><input value={form.destination} onChange={(event) => setForm({ ...form, destination: event.target.value })} required /></div>
            </div>
            <label>Distance (km)</label><input type="number" min="1" value={form.distance} onChange={(event) => setForm({ ...form, distance: event.target.value })} />
            <p className="muted">Estimated delivery: {etaDays(form.distance)} day(s).</p>
            <button type="submit">Create shipment</button>
          </form>

          <div className="card" id="track">
            <h2>Track a shipment</h2>
            <label>Tracking code</label>
            <div className="row"><div><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="KGL-MSR-001" /></div></div>
            {query ? (found ? (
              <div style={{ marginTop: 16 }}>
                <span className={"badge " + (found.status === "delivered" ? "ok" : "warn")}>{found.status}</span>
                <h3 style={{ marginTop: 10 }}>{found.origin} to {found.destination}</h3>
                <p className="muted">{found.code} - {found.distance} km - ETA {etaDays(found.distance)} day(s)</p>
                <div className="timeline">
                  {STATUSES.map((status, index) => (
                    <div className="event" key={status} style={{ opacity: index <= statusIndex(found.status) ? 1 : 0.35 }}>
                      <strong>{status}</strong>
                    </div>
                  ))}
                </div>
                {found.status !== "delivered" ? <button className="btn soft" onClick={() => move(found.code)}>Mark {advance(found.status)}</button> : null}
              </div>
            ) : <p className="muted" style={{ marginTop: 12 }}>No shipment with that code.</p>) : null}
          </div>
        </div>

        <h2 style={{ marginTop: 24 }}>All shipments</h2>
        <div className="card"><table><thead><tr><th>Code</th><th>Route</th><th>Status</th><th>ETA</th><th></th></tr></thead><tbody>
          {shipments.map((shipment) => (
            <tr key={shipment.code}><td>{shipment.code}</td><td>{shipment.origin} to {shipment.destination}</td><td>{shipment.status}</td><td>{etaDays(shipment.distance)} day(s)</td>
              <td>{shipment.status !== "delivered" ? <button className="btn soft" onClick={() => move(shipment.code)}>Advance</button> : null}</td></tr>
          ))}
        </tbody></table></div>
      </main>
      <footer>Project #88 - Built by Manzi</footer>
    </div>
  );
}
