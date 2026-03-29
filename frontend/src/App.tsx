import React, { useCallback, useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import StatsCards from "./components/StatsCards";
import CandidatesTable from "./components/CandidatesTable";
import { fetchCandidates } from "./api/client";
import type { Candidate } from "./api/types";

export default function App() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const refreshCandidates = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCandidates();
      setCandidates(data);
    } catch (e) {
      const message =
        e instanceof Error ? e.message : "Неизвестная ошибка загрузки";
      setError(`Не удалось загрузить кандидатов: ${message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshCandidates();
  }, [refreshCandidates]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex min-h-screen">
        <Sidebar onRefreshRequested={refreshCandidates} />

        <main className="flex-1 p-6">
          <header className="mb-5">
            <div className="text-sm text-slate-400">Панель</div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">
              Дашборд кандидатов
            </h1>
          </header>

          <StatsCards candidates={candidates} loading={loading} />

          <CandidatesTable
            candidates={candidates}
            loading={loading}
            error={error}
            onRefresh={refreshCandidates}
          />
        </main>
      </div>
    </div>
  );
}

