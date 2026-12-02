"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import * as client from "../../../../account/client";
import PeopleTable from "../Table";
import type { User } from "../../../../account/users/page";
export default function PeopleTablePage() {
  const { cid } = useParams<{ cid: string }>();
  const [users, setUsers] = useState<User[]>([]);
  const fetchUsers = async () => {
    setUsers(await client.findUsersForCourse(cid));
  };
  useEffect(() => {
    void fetchUsers();
  }, [cid]);
  return <PeopleTable users={users} fetchUsers={() => void fetchUsers()} />;
}