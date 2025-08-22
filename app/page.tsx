"use client";

import Footer from "@/components/ui/footer";
import Loading from "@/components/ui/loading";
import Logged from "@/components/ui/logged";
import NotLogged from "@/components/ui/not-logged";
import { useAuthStore } from "@/store/useAuthStore";
import { useEffect } from "react";

export default function HomePage() {
  const {user,fetchUser,loading} = useAuthStore();

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  if(loading) return <Loading width="w-20 mt-10"/>;

  return (
    <div className="bg-gray-100">
      {user ? <Logged user={user} /> : <NotLogged />}
      <Footer />
    </div>
  );
}
