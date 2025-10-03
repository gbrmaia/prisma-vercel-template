"use client";

import { useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function Dashboard() {
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "unauthenticated") {
      toast.error("Você precisa estar logado para acessar esta página");
    }
  }, [status]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-lg">Carregando...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Acesso Negado
          </h1>
          <p className="text-gray-600 mb-4">
            Você precisa estar logado para acessar esta página
          </p>
          <Button onClick={() => (window.location.href = "/")}>
            Ir para Login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">
          Você está autenticado! 🎉
        </h1>
        <p className="text-lg text-gray-600">
          Bem-vindo, <strong>{session.user?.name}</strong>!
        </p>
        <Button onClick={() => signOut()} variant="destructive">
          Sair
        </Button>
      </div>
    </div>
  );
}
