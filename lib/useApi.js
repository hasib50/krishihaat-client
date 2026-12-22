"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "./apiFetch";

export function useApi(path) {
  const [state, setState] = useState({ data: null, error: null });
  useEffect(() => {
    apiFetch(path).then((data) => setState({ data, error: null })).catch((e) => setState({ data: null, error: e.message }));
  }, [path]);
  return state;
}
