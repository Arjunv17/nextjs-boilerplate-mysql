// import NextAuth, { type NextAuthOptions } from "next-auth";

// // /**
// //  * 🔹 Extend NextAuth types
// //  */
// declare module "next-auth" {
//   interface User {
//     id: string;
//     role: string;
//   }

//   interface Session {
//     user: {
//       id: string;
//       role: string;
//       name?: string | null;
//       email?: string | null;
//     };
//   }
// }

// declare module "next-auth/jwt" {
//   interface JWT {
//     id: string;
//     role: string;
//   }
// }

// export n