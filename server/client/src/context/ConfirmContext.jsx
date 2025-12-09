import { createContext, useContext, useState } from "react";

const ConfirmContext = createContext(null);

export function ConfirmProvider({ children }) {
  const [confirmState, setConfirmState] = useState(null);
  // { title, message, onConfirm }

  function confirm({ title = "Are you sure?", message, onConfirm }) {
    console.log("[ConfirmContext] open confirm:", { title, message });
    setConfirmState({ title, message, onConfirm });
  }

  function handleCancel() {
    setConfirmState(null);
  }

  function handleConfirm() {
    if (confirmState?.onConfirm) {
      confirmState.onConfirm();
    }
    setConfirmState(null);
  }

  return (
    <ConfirmContext.Provider value={{ confirm }}>
      {children}

      {confirmState && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-xl bg-slate-900 text-slate-50 border border-slate-700 shadow-2xl p-4">
            <h3 className="font-bold text-lg mb-2">
              {confirmState.title}
            </h3>

            <p className="py-2 text-sm text-slate-100">
              {confirmState.message}
            </p>

            <div className="mt-4 flex justify-end gap-2">
              <button
                className="btn btn-ghost btn-sm"
                onClick={handleCancel}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary btn-sm"
                onClick={handleConfirm}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  );
}

export function useConfirm() {
  const ctx = useContext(ConfirmContext);
  if (!ctx) throw new Error("useConfirm must be used inside <ConfirmProvider />");
  return ctx;
}
