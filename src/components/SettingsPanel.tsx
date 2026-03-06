import React from "react";
import useSettingsStore, { ASPECT_RATIOS, AspectRatioKey } from "../stores/settingsStore";
import { configNames } from "../themeConfigs";

const SettingsPanel: React.FC = () => {
  const {
    cardWidth,
    cardHeight,
    aspectRatio,
    viewMode,
    selectedTheme,
    setCardWidth,
    setCardHeight,
    setAspectRatio,
    setViewMode,
    setSelectedTheme,
  } = useSettingsStore();

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 m-4 w-[300px] overflow-y-auto">
      <div className="flex flex-col gap-5">
        {/* 模式切换 */}
        <div className="flex rounded-lg bg-gray-100 p-1">
          {["分页卡片", "长卡片"].map((tab) => (
            <button
              key={tab}
              className={`flex-1 py-1.5 text-sm rounded-md transition-colors ${viewMode === tab ? "bg-white text-indigo-600 shadow-sm" : "text-gray-500"}`}
              onClick={() => setViewMode(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 比例选择 */}
        {viewMode === "分页卡片" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              卡片比例
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(ASPECT_RATIOS) as AspectRatioKey[]).map((key) => (
                <button
                  key={key}
                  className={`py-1.5 text-xs rounded-md border transition-colors ${
                    aspectRatio === key
                      ? "bg-indigo-50 border-indigo-400 text-indigo-700"
                      : "border-gray-200 text-gray-500 hover:border-gray-300"
                  }`}
                  onClick={() => setAspectRatio(key)}
                >
                  {key}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 宽度设置 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            宽度
          </label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={300}
              max={800}
              value={cardWidth}
              onChange={(e) => setCardWidth(parseInt(e.target.value))}
              className="flex-1"
            />
            <span className="text-sm text-gray-500 w-16 text-right">
              {cardWidth}px
            </span>
          </div>
          {viewMode === "分页卡片" && (
            <div className="text-xs text-gray-400 mt-1">
              高度: {cardHeight}px
            </div>
          )}
        </div>

        {/* 主题选择 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">选择主题</label>
          <div className="grid grid-cols-2 gap-2">
            {configNames.map((themeName) => (
              <button
                key={themeName}
                className={`py-2 px-3 text-xs rounded-lg border transition-colors ${
                  selectedTheme === themeName
                    ? "bg-indigo-50 border-indigo-400 text-indigo-700"
                    : "border-gray-200 text-gray-600 hover:border-gray-300"
                }`}
                onClick={() => setSelectedTheme(themeName)}
              >
                {themeName}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
