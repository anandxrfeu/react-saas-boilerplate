import React, { useEffect } from "react";
import { Navigate, useSearchParams } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

const Success = () => {
  const [status, setStatus] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);
  const [qp] = useSearchParams();
  const {refreshUser} = useAuth();

  // Simple polling loop that stops on unmount or when unlocked
  React.useEffect(() => {
    let timer = null;
    let stopped = false;

    const session_id = qp.get("session_id") || undefined;

    const fetchStatus = async () => {
      try {
        const { data } = await api.get(`${import.meta.env.VITE_API_BASE_URL}/billing/status`, {
          params: session_id ? { session_id } : undefined, // <-- pass session_id if present
        });
        setStatus(data);
        setLoading(false);

        // Keep polling until unlocked (use a small backoff)
        if (!stopped && (!data || !data.unlocked)) {
          timer = setTimeout(fetchStatus, 1500);
        }
      } catch (err) {
        console.log(err);
        setError(true);
        setLoading(false);
      }
    };

    fetchStatus();
    return () => {
      stopped = true;
      if (timer) clearTimeout(timer);
    };
  }, [qp]);

  // Redirect once unlocked (and optionally ensure active)
  if (status && status.unlocked && (status.status === "active" || status.status === "trialing" )) {
    refreshUser()
    return <Navigate to="/app" replace />;
  }

  return (
    <React.Fragment>
      <h2>Success Page</h2>
      {loading && <p>Checking your subscription status…</p>}
      {!loading && error && <p>Something went wrong. Please refresh.</p>}
      {!loading && status && !status.unlocked && (
        <p>Waiting for payment confirmation…</p>
      )}
      {!loading && status && status.unlocked && status.status !== "active" && (
        <p>Status: {String(status.status)}</p>
      )}
    </React.Fragment>
  );
};

export default Success;
