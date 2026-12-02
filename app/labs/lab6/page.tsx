import Connection from "./Connection";
import Todos from "./Todos";
import Users from "./Users";
export default function Lab6() {
  return (
    <div id="wd-lab6" className="p-4">
      <h2 className="text-2xl font-semibold">Lab 6</h2>
      <p className="text-sm text-neutral-600">Programming MongoDB with Mongoose.</p>
      <Connection />
      <Todos />
      <Users />
    </div>
  );
}