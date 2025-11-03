"use client";
import { Home } from "./index";
import  useAuthStore  from "./components/store/AuthStore";
import { useEffect,useState } from "react";
import { Login } from "./pages/Login";

export default function Index() {
  const { user, isLoading, initializeAuth } = useAuthStore();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black flex items-center justify-center">
        <div className="text-lg">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="flex min-h-screen items-center justify-center font-sans">
        <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
          <div className="grid grid-cols-1 w-full">
            {/* Mostrar Home si hay usuario, Login si no */}
            {user ? <Home /> : <Login />}
          </div>
        </main>
      </div>
    </div>
  );
}
