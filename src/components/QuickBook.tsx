import { tripLabels, TRIP_TYPES } from "@/lib/validation";

/** Plain GET form: sends the visitor to /booking with fields pre-filled. */
export default function QuickBook() {
  return (
    <form className="quick" action="/booking" method="get">
      <h2>Plan your trip</h2>
      <div className="form">
        <div className="field">
          <label htmlFor="q-type">Trip type</label>
          <select id="q-type" name="type" defaultValue="ONE_WAY">
            {TRIP_TYPES.map((t) => <option key={t} value={t}>{tripLabels[t]}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="q-pickup">Pickup location</label>
          <input id="q-pickup" name="pickup" autoComplete="off" placeholder="e.g. Shahtalai" />
        </div>
        <div className="field">
          <label htmlFor="q-drop">Drop location</label>
          <input id="q-drop" name="drop" autoComplete="off" placeholder="e.g. Shimla" />
        </div>
        <button className="btn btn-primary" type="submit">Continue to booking</button>
      </div>
    </form>
  );
}
