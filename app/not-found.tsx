"use client";

import Link from "next/link";
import { MoveLeft, HelpCircle } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 p-6 font-sans">
      <div className="max-w-md w-full text-center space-y-6 p-8 rounded-3xl border border-slate-900 bg-slate-950/40 backdrop-blur-md">
        <div className="flex justify-center">
          <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
            <HelpCircle className="w-10 h-10 animate-bounce" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">
            404
          </h1>
          <h2 className="text-xl font-bold tracking-tight text-slate-200">
            Página No Encontrada / Page Not Found
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Parece que la coordenada que buscas no existe o se encuentra temporalmente fuera de línea.
            <br />
            <span className="italic block mt-1 text-xs">
              The page you are looking for does not exist or has been moved.
            </span>
          </p>
        </div>

        <div className="pt-4">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase transition-all bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/10 cursor-pointer"
          >
            <MoveLeft className="w-4 h-4" />
            <span>Volver al Inicio / Return Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
