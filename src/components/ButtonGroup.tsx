import { useState } from "react";

interface ButtonGroupProps {
  isDarkMode: boolean;
  showClock: boolean;
  onDarkModeChange: (isDark: boolean) => void;
  onShowClockChange: (show: boolean) => void;
  onExport: () => Promise<void>;
}

const ButtonGroup: React.FC<ButtonGroupProps> = ({
  onExport,
}) => {
  const [exporting, setExporting] = useState(false);

  const handleClick = async () => {
    if (exporting) return;
    setExporting(true);
    try {
      await onExport();
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="flex items-center space-x-4">
      <button
        onClick={handleClick}
        disabled={exporting}
        className={`px-6 py-2 rounded-md font-medium shadow-sm transition-colors ${
          exporting
            ? "bg-gray-400 text-white cursor-not-allowed"
            : "bg-indigo-600 text-white hover:bg-indigo-700"
        }`}
      >
        {exporting ? "导出中..." : "导出 PNG"}
      </button>
    </div>
  );
};

export default ButtonGroup;
