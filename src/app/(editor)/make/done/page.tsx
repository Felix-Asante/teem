import { DoneStep } from "@/features/editor";
import { ToastProvider } from "@/ui/toast";

export default function DonePage() {
  return (
    <ToastProvider>
      <div className="flex flex-1 flex-col bg-laminate pt-0">
        <DoneStep />
      </div>
    </ToastProvider>
  );
}
