"use client";
import { useEffect, useState } from "react";
import { FaCheck, FaUserCircle } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import { IoCloseSharp } from "react-icons/io5";
import * as client from "../../../account/client";
import type { User } from "../../../account/users/page";
export default function PeopleDetails({
  uid,
  onClose,
}: {
  uid: string | null;
  onClose: () => void;
}) {
  const [user, setUser] = useState<Partial<User>>({});
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [section, setSection] = useState("");
  const [editing, setEditing] = useState(false);
  const fetchUser = async () => {
    if (!uid) return;
    const next = await client.findUserById(uid);
    setUser(next ?? {});
    setName(`${next?.firstName ?? ""} ${next?.lastName ?? ""}`.trim());
    setEmail(next?.email ?? "");
    setRole(next?.role ?? "");
    setSection(next?.section ?? "");
  };
  useEffect(() => { if (uid) void fetchUser(); }, [uid]);
  if (!uid) return null;
  const saveUser = async () => {
    const [firstName, ...rest] = name.split(" ");
    const lastName = rest.join(" ");
    const updatedUser = { ...user, firstName, lastName, email, role, section, _id: uid };
    await client.updateUser(updatedUser);
    setUser(updatedUser);
    setEditing(false);
    onClose();
  };
  const removeUser = async () => {
    await client.deleteUser(uid);
    onClose();
  };
  const saveOnEnter = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") void saveUser();
  };
  return (
    <div className="wd-people-details fixed top-0 end-0 bottom-0 z-20 w-full max-w-sm bg-white p-4 shadow">
      <button onClick={onClose} type="button" className="wd-close-details absolute end-2 top-2">
        <IoCloseSharp className="text-3xl" />
      </button>
      <div className="mt-2 text-center">
        <FaUserCircle className="me-2 inline text-4xl text-neutral-500" />
      </div>
      <hr />
      <div className="text-lg text-red-700">
        {!editing && (
          <FaPencil onClick={() => setEditing(true)} className="wd-edit float-end mt-2 cursor-pointer text-base" />
        )}
        {editing && (
          <FaCheck onClick={() => void saveUser()} className="wd-save float-end me-2 mt-2 cursor-pointer text-base" />
        )}
        {!editing && (
          <div onClick={() => setEditing(true)} className="wd-name">
            {user.firstName} {user.lastName}
          </div>
        )}
        {editing && (
          <input onChange={(e) => setName(e.target.value)} value={name} onKeyDown={saveOnEnter}
            className="wd-edit-name w-1/2 rounded border border-neutral-300 px-2 py-1" />
        )}
      </div>
      {!editing && (
        <>
          <b>Roles:</b> <span className="wd-roles">{user.role}</span>
          <br />
          <b>Email:</b> <span className="wd-email">{user.email}</span>
          <br />
          <b>Section:</b> <span className="wd-section">{user.section}</span>
          <br />
        </>
      )}
      {editing && (
        <div className="my-2 flex flex-col gap-2">
          <label className="text-sm">
            <b>Email:</b>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} onKeyDown={saveOnEnter}
              className="wd-edit-email ms-2 w-2/3 rounded border border-neutral-300 px-2 py-1" />
          </label>
          <label className="text-sm">
            <b>Role:</b>
            <select value={role} onChange={(e) => setRole(e.target.value)}
              className="wd-edit-role ms-2 rounded border border-neutral-300 px-2 py-1">
              <option value="STUDENT">Students</option>
              <option value="TA">Assistants</option>
              <option value="FACULTY">Faculty</option>
              <option value="ADMIN">Administrators</option>
            </select>
          </label>
          <label className="text-sm">
            <b>Section:</b>
            <input value={section} onChange={(e) => setSection(e.target.value)} onKeyDown={saveOnEnter}
              placeholder="e.g. S101" className="wd-edit-section ms-2 w-1/3 rounded border border-neutral-300 px-2 py-1" />
          </label>
        </div>
      )}
      <b>Login ID:</b> <span className="wd-login-id">{user.loginId}</span>
      <br />
      <b>Total Activity:</b> <span className="wd-total-activity">{user.totalActivity}</span>
      <hr />
      <button onClick={() => void removeUser()} type="button" className="wd-delete float-end rounded bg-red-600 px-3 py-1 text-sm text-white">
        Delete
      </button>
      <button onClick={onClose} type="button" className="wd-cancel float-end me-2 rounded bg-neutral-200 px-3 py-1 text-sm">
        Cancel
      </button>
    </div>
  );
}