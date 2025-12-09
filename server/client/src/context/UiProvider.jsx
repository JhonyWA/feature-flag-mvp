import { AlertProvider } from "./AlertContext.jsx";
import { ConfirmProvider } from "./ConfirmContext.jsx";
import { PromptProvider } from "./PromptContext.jsx";
import { LoadingProvider } from "./LoadingContext.jsx";

export function AppProviders({ children }) {
  return (
    <LoadingProvider>
      <AlertProvider>
        <ConfirmProvider>
          <PromptProvider>{children}</PromptProvider>
        </ConfirmProvider>
      </AlertProvider>
    </LoadingProvider>
  );
}
