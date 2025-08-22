'use client'

import { useAuthStore } from "@/store/useAuthStore";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Loading from "./loading";
import Link from "next/link";

const Navbar = () => {
  const { fetchUser, user, logout } = useAuthStore();
  const router = useRouter();
  const [loadingg, setLoading] = useState(true); // ✅ add loading

  useEffect(() => {
    const init = async () => {
      await fetchUser();
      setLoading(false); // ✅ fetch finished
    };
    init();
  }, [fetchUser]);

  useEffect(() => {
    if (!loadingg && !user) {
      // ✅ only redirect after we know the result
      router.push("/login");
    }
  }, [loadingg, user, router]);

    return (
    <div className="flex justify-between items-center mb-10">
        <Link href={'/'}>
        <div className="flex justify-center items-center gap-4">
          <Image src={'/logo.png'} alt="logo" width={50} height={0} />
          <h1 className="text-5xl font-bold hidden md:block">DoNote</h1>
        </div>
        </Link>
        {loadingg?<Loading />:<div className="flex items-center justify-center gap-6">
          <span className="md:text-3xl sm:text-2xl font-bold text-gray-800">Welcome, {user?.name || "User"}</span>
          <button
            onClick={logout}
            className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
          >
             Logout
          </button>
        </div>}
      </div>
  );
}
 
export default Navbar;