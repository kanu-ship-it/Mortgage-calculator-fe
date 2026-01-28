interface ProgressBarProps {
  progress: number;
}

export default function ProgressBar({ progress }: Readonly<ProgressBarProps>) {
  return (
    <div className="bg-teal-900 px-8 pb-6">
      <div className="relative">
        <div className="w-full bg-teal-800 h-2 rounded-full overflow-hidden">
          <div
            className="bg-yellow-600 h-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div
          className="absolute top-0 bg-yellow-700 text-white text-xs px-2 py-1 rounded transform -translate-y-8"
          style={{ 
            left: `${progress}%`, 
            transform: `translateX(-50%) translateY(-2rem)` 
          }}
        >
          {progress}%
        </div>
      </div>
    </div>
  );
}