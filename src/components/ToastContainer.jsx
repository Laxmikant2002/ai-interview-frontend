function ToastContainer({ toasts }) {
  return (
    <div
      className="fixed top-2 left-2 right-2 md:top-4 md:left-auto md:right-4 z-50 space-y-2 md:w-[24rem]"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((toast) => {
        let bgColor = "bg-cyan-500";
        if (toast.type === "success") bgColor = "bg-emerald-600";
        if (toast.type === "error") bgColor = "bg-red-600";

        return (
          <div
            key={toast.id}
            className={`toast ${bgColor} text-white px-4 py-3 rounded-lg shadow-lg font-medium text-sm break-words`}
          >
            {toast.message}
          </div>
        );
      })}
    </div>
  );
}

export default ToastContainer;
