import { createContext, useContext, useState } from "react";

const AlertContext = createContext(null);

export function AlertProvider({ children }) {
  const [alertState, setAlertState] = useState(null);

  function showAlert({ title = "Alert", message, type = "info" }) {
    console.log("[AlertContext] showAlert called:", { title, message, type });
    setAlertState({ title, message, type });
  }

  function hideAlert() {
    setAlertState(null);
  }

  return (
    <AlertContext.Provider value={{ showAlert, hideAlert }}>
      {children}

      {alertState && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-xl bg-slate-900 text-slate-50 border border-slate-700 shadow-2xl p-4">
            <h3 className="font-bold text-lg mb-2">
              {alertState.title}
            </h3>

            <p className="py-2 text-sm text-slate-100">
              {alertState.message}
            </p>

            <div className="mt-4 flex justify-end">
              <button
                className="btn btn-primary btn-sm"
                onClick={hideAlert}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </AlertContext.Provider>
  );
}

export function useAlert() {
  const ctx = useContext(AlertContext);
  if (!ctx) throw new Error("useAlert must be used inside <AlertProvider />");
  return ctx;
}
