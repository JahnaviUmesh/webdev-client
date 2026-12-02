"use client";
import { useState } from "react";
import axios from "axios";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
type Status = { readyState: number; state: string; database: string; host: string };
export default function Connection() {
  const [status, setStatus] = useState<Status | null>(null);
  const [error, setError] = useState("");
  const readStatus = async () => {
    try {
      setError("");
      const { data } = await axios.get(`${HTTP_SERVER}/api/lab6/connection`);
      setStatus(data);
    } catch {
      setStatus(null);
      setError("Could not reach the Express server on " + HTTP_SERVER);
    }
  };
  return (
    <div id="wd-lab6-connection" className="my-4 rounded border border-neutral-300 p-4">
      <h3 className="text-lg font-semibold">MongoDB connection</h3>
      <p className="text-sm text-neutral-600">
        Students set DATABASE_CONNECTION_STRING on Express. This demo checks the server&apos;s database connection status.
      </p>
      <button id="wd-lab6-read-connection" type="button" onClick={() => void readStatus()}
        className="mt-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white">
        Read connection status
      </button>
      <p id="wd-lab6-connection-status" className="mt-2 text-sm">
        {error
          ? error
          : status
            ? `${status.state} (readyState ${status.readyState}) to database "${status.database}" on ${status.host}`
            : "Click to read the connection status."}
      </p>
    </div>
  );
}