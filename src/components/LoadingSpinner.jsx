const LoadingSpinner = ({ fullScreen = true }) => {
  return (
    <div
      className={`flex items-center justify-center ${
        fullScreen ? 'min-h-screen' : 'py-20'
      } bg-sand-50 dark:bg-ink`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-14 w-14">
          <div className="absolute inset-0 rounded-full border-4 border-forest-100 dark:border-forest-800" />
          <div className="absolute inset-0 rounded-full border-4 border-t-forest-600 animate-spin" />
        </div>
        <p className="font-display text-forest-700 dark:text-sand-200">Loading Nestify...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
