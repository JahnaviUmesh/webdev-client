"use client";
import { useEffect, useState } from "react";
import { FaPlus } from "react-icons/fa";
import * as client from "../../(kambaz)/account/client";
type User = { _id: string; firstName: string; lastName: string; username: string; role: string; email?: string };
export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const fetchUsers = async () => setUsers(await client.findAllUsers());
  useEffect(() => { void fetchUsers(); }, []);
  const filterByRole = async (next: string) => {
    setRole(next);
    setName("");
    setUsers(next ? await client.findUsersByRole(next) : await client.findAllUsers());
  };
  const filterByName = async (next: string) => {
    setName(next);
    setRole("");
    setUsers(next ? await client.findUsersByPartialName(next) : await client.findAllUsers());
  };
  const createUser = async () => {
    const user = await client.createUser({
      firstName: "Lab6",
      lastName: `Student ${users.length + 1}`,
      username: `lab6user${Date.now()}`,
      password: "password123",
      role: "STUDENT",
      email: "lab6@kambaz.dev",
    });
    setUsers([...users, user]);
  };
  const startEdit = (user: User) => {
    setEditingId(user._id);
    setEditName(`${user.firstName} ${user.lastName}`);
  };
  const saveName = async (user: User) => {
    const [firstName, ...rest] = editName.trim().split(" ");
    const updates = { _id: user._id, firstName, lastName: rest.join(" ") };
    await client.updateUser(updates);
    setEditingId(null);
    setUsers(users.map((u) => (u._id === user._id ? { ...u, ...updates } : u)));
  };
  const deleteUser = async (userId: string) => {
    await client.deleteUser(userId);
    setUsers(users.filter((u) => u._id !== userId));
  };
  return (
    <div id="wd-lab6-users" className="my-4 rounded border border-neutral-300 p-4">
      <button id="wd-lab6-add-user" type="button" onClick={() => void createUser()}
        className="float-end rounded bg-red-600 px-3 py-1.5 text-sm text-white">
        <FaPlus className="me-2 inline" />Users
      </button>
      <h3 className="text-lg font-semibold">Users</h3>
      <input id="wd-lab6-filter-by-name" value={name} onChange={(e) => void filterByName(e.target.value)}
        placeholder="Search people" className="me-2 mb-2 w-1/4 rounded border border-neutral-300 px-2 py-1 text-sm" />
      <select id="wd-lab6-select-role" value={role} onChange={(e) => void filterByRole(e.target.value)}
        className="mb-2 w-1/4 rounded border border-neutral-300 px-2 py-1 text-sm">
        <option value="">All Roles</option>
        <option value="STUDENT">Students</option>
        <option value="TA">Assistants</option>
        <option value="FACULTY">Faculty</option>
        <option value="ADMIN">Administrators</option>
      </select>
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Role</th>
            <th className="p-2">Email</th>
            <th className="p-2"></th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="odd:bg-neutral-50">
              <td className="p-2">
                {editingId === user._id ? (
                  <input value={editName} onChange={(e) => setEditName(e.target.value)} autoFocus
                    onKeyDown={(e) => { if (e.key === "Enter") void saveName(user); if (e.key === "Escape") setEditingId(null); }}
                    className="wd-lab6-edit-name rounded border border-neutral-300 px-2 py-0.5" />
                ) : (
                  <span onClick={() => startEdit(user)} className="wd-lab6-user-name cursor-pointer">
                    {user.firstName} {user.lastName}
                  </span>
                )}
              </td>
              <td className="wd-lab6-user-role p-2">{user.role}</td>
              <td className="wd-lab6-user-email p-2">{user.email}</td>
              <td className="p-2">
                <button type="button" onClick={() => void deleteUser(user._id)}
                  className="wd-lab6-delete-user rounded bg-neutral-200 px-2 py-0.5 text-xs">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}