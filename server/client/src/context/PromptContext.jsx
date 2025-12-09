import { createContext, useContext, useState } from "react";

const PromptContext = createContext(null);

export function PromptProvider({ children }) {
  const [promptState, setPromptState] = useState(null);
  function prompt(options) {
    const {
      title = "Edit",
      message,
      defaultValue = "",
      data = null,
      render = null,
    } = options;

    return new Promise((resolve) => {
      setPromptState({
        title,
        message,
        defaultValue,
        value: defaultValue,
        resolve,
        data,
        render,
      });
    });
  }

  function updateValue(value) {
    setPromptState((prev) => (prev ? { ...prev, value } : prev));
  }

  function closePrompt() {
    setPromptState(null);
  }

  // usado no modo simples (input)
  function handleResult(ok) {
    if (!promptState) return;

    if (ok) {
      // no modo simples, resolve string
      promptState.resolve(promptState.value);
    } else {
      promptState.resolve(null);
    }

    setPromptState(null);
  }

  // helpers para o modo "livre" com render
  function buildRenderContent() {
    if (!promptState.render) return null;

    const { render, data, resolve } = promptState;

    // resolve custom: caller decide o que retornar (objeto, string, etc)
    const customResolve = (result) => {
      resolve(result);
      setPromptState(null);
    };

    const customClose = () => {
      resolve(null);
      setPromptState(null);
    };

    /**
     * A função render recebe:
     * - data: qualquer objeto que tu passou em prompt({ data })
     * - value / setValue: se quiser ainda usar o value interno
     * - resolve: para finalizar o prompt com resultado custom
     * - close: para cancelar
     */
    return render({
      data,
      value: promptState.value,
      setValue: updateValue,
      resolve: customResolve,
      close: customClose,
    });
  }

  return (
    <PromptContext.Provider value={{ prompt }}>
      {children}

      {promptState && (
        <div className="fixed inset-0 z-[9997] flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl bg-slate-900 text-slate-50 border border-slate-700 shadow-2xl p-4">
            <h3 className="font-bold text-lg mb-2">{promptState.title}</h3>

            {promptState.message && (
              <p className="py-2 text-sm text-slate-100">
                {promptState.message}
              </p>
            )}

            {/* Se o dev passou um render custom, usa ele */}
            {promptState.render ? (
              <div className="mt-3">
                {buildRenderContent()}
              </div>
            ) : (
              <>
                {/* Modo simples: input de texto */}
                <input
                  autoFocus
                  className="input input-bordered w-full bg-slate-800 border-slate-700 text-sm text-slate-50 mt-3"
                  value={promptState.value}
                  onChange={(e) => updateValue(e.target.value)}
                />

                <div className="mt-4 flex justify-end gap-2">
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => handleResult(false)}
                  >
                    Cancel
                  </button>

                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => handleResult(true)}
                  >
                    Save
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </PromptContext.Provider>
  );
}

export function usePrompt() {
  const ctx = useContext(PromptContext);
  if (!ctx) throw new Error("usePrompt must be used inside <PromptProvider />");
  return ctx;
}
