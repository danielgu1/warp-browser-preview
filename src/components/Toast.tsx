import { useApp } from '../store';

export const Toast = () => {
  const { showPreviewToast, dismissPreviewToast, setActiveTab } = useApp();

  if (!showPreviewToast) return null;

  const handleOpenPreview = () => {
    setActiveTab('preview');
    dismissPreviewToast();
  };

  return (
    <div className="fixed bottom-6 right-6 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl p-4 max-w-sm z-50 animate-slide-up">
      <div className="flex items-start gap-3">
        <div className="text-2xl">🎉</div>
        <div className="flex-1">
          <h4 className="font-semibold text-white mb-1">Preview Available</h4>
          <p className="text-sm text-gray-400 mb-3">Your web service is now running on port 3000</p>
          <div className="flex gap-2">
            <button
              onClick={handleOpenPreview}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Open Preview
            </button>
            <button
              onClick={dismissPreviewToast}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white text-sm font-medium rounded-lg transition-colors"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
