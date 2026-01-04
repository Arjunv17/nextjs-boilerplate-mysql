"use client";

import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/login" })}
      className="text-red-600 hover:bg-gray-100 px-4 py-2 rounded-lg"
    >
      Logout
    </button>
  );
}
