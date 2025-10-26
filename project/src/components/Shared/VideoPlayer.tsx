import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize, RotateCcw } from 'lucide-react';

interface VideoPlayerProps {
  title: string;
  description: string;
  thumbnailColor: string;
  onComplete?: () => void;
}

export function VideoPlayer({ title, description, thumbnailColor, onComplete }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(100);
  const [showControls, setShowControls] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const duration = 45;

  useEffect(() => {
    if (isPlaying && currentTime < duration) {
      timerRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          const newTime = prev + 0.1;
          if (newTime >= duration) {
            setIsPlaying(false);
            setIsComplete(true);
            if (onComplete) onComplete();
            return duration;
          }
          return newTime;
        });
      }, 100);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPlaying, currentTime, duration, onComplete]);

  useEffect(() => {
    if (showControls && isPlaying) {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }

    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [showControls, isPlaying]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    setHasStarted(true);
  };

  const handleRestart = () => {
    setCurrentTime(0);
    setIsPlaying(true);
    setIsComplete(false);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    setCurrentTime(newTime);
  };

  const handleMouseMove = () => {
    setShowControls(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (currentTime / duration) * 100;

  const videoContent = [
    { time: 0, text: "Welcome! Let's learn about entrepreneurship..." },
    { time: 10, text: "Entrepreneurs identify problems in their community" },
    { time: 20, text: "They think creatively about solutions" },
    { time: 30, text: "Then they take action to make a difference" },
    { time: 40, text: "You can be an entrepreneur too!" },
  ];

  const currentContent = videoContent.reduce((acc, content) => {
    if (currentTime >= content.time) return content;
    return acc;
  }, videoContent[0]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full"
    >
      <div
        className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video bg-black group"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => isPlaying && setShowControls(false)}
      >
        {!hasStarted ? (
          <div className={`absolute inset-0 bg-gradient-to-br ${thumbnailColor} flex items-center justify-center`}>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePlayPause}
              className="relative z-10 bg-white bg-opacity-90 p-8 rounded-full shadow-2xl hover:bg-opacity-100 transition"
            >
              <Play className="w-16 h-16 text-gray-800" fill="currentColor" />
            </motion.button>

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/70 to-transparent p-8 text-white">
              <h3 className="text-2xl font-bold mb-2">{title}</h3>
              <p className="text-sm opacity-90">{description}</p>
              <div className="mt-4 flex items-center gap-2 text-sm">
                <div className="bg-white/20 px-3 py-1 rounded-full">
                  {formatTime(duration)} min
                </div>
                <div className="bg-white/20 px-3 py-1 rounded-full">
                  Educational
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className={`absolute inset-0 bg-gradient-to-br ${thumbnailColor}`}>
              <motion.div
                key={currentContent.text}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex items-center justify-center p-12"
              >
                <div className="text-center text-white">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-32 h-32 mx-auto mb-8 bg-white/20 rounded-full flex items-center justify-center"
                  >
                    <div className="w-24 h-24 bg-white/30 rounded-full flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/40 rounded-full" />
                    </div>
                  </motion.div>
                  <motion.h2
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-4xl font-bold mb-4 drop-shadow-lg"
                  >
                    {currentContent.text}
                  </motion.h2>
                </div>
              </motion.div>

              {isComplete && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 bg-black/80 flex items-center justify-center"
                >
                  <div className="text-center text-white">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", delay: 0.2 }}
                      className="text-6xl mb-4"
                    >
                      ✓
                    </motion.div>
                    <h3 className="text-3xl font-bold mb-4">Video Complete!</h3>
                    <p className="text-xl mb-8 text-gray-300">Great job watching the entire lesson</p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleRestart}
                      className="px-8 py-3 bg-white text-gray-900 rounded-xl font-semibold flex items-center gap-2 mx-auto"
                    >
                      <RotateCcw className="w-5 h-5" />
                      Watch Again
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </div>

            <AnimatePresence>
              {showControls && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"
                >
                  <div className="absolute bottom-0 left-0 right-0 p-6 pointer-events-auto">
                    <div className="mb-4">
                      <input
                        type="range"
                        min="0"
                        max={duration}
                        step="0.1"
                        value={currentTime}
                        onChange={handleSeek}
                        className="w-full h-2 bg-white/30 rounded-full appearance-none cursor-pointer"
                        style={{
                          background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${progress}%, rgba(255,255,255,0.3) ${progress}%, rgba(255,255,255,0.3) 100%)`,
                        }}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={handlePlayPause}
                          className="p-2 bg-white/20 hover:bg-white/30 rounded-full transition"
                        >
                          {isPlaying ? (
                            <Pause className="w-6 h-6 text-white" fill="white" />
                          ) : (
                            <Play className="w-6 h-6 text-white" fill="white" />
                          )}
                        </motion.button>

                        <div className="flex items-center gap-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setIsMuted(!isMuted)}
                            className="p-2 hover:bg-white/20 rounded transition"
                          >
                            {isMuted ? (
                              <VolumeX className="w-5 h-5 text-white" />
                            ) : (
                              <Volume2 className="w-5 h-5 text-white" />
                            )}
                          </motion.button>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={isMuted ? 0 : volume}
                            onChange={(e) => {
                              setVolume(parseInt(e.target.value));
                              setIsMuted(parseInt(e.target.value) === 0);
                            }}
                            className="w-20 h-1 bg-white/30 rounded-full appearance-none cursor-pointer"
                            style={{
                              background: `linear-gradient(to right, white 0%, white ${isMuted ? 0 : volume}%, rgba(255,255,255,0.3) ${isMuted ? 0 : volume}%, rgba(255,255,255,0.3) 100%)`,
                            }}
                          />
                        </div>

                        <span className="text-white text-sm font-medium">
                          {formatTime(currentTime)} / {formatTime(duration)}
                        </span>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 hover:bg-white/20 rounded transition"
                      >
                        <Maximize className="w-5 h-5 text-white" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {!showControls && isPlaying && (
              <div
                className="absolute inset-0 cursor-pointer"
                onClick={() => setShowControls(true)}
              />
            )}
          </>
        )}
      </div>

      <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 rounded-lg">
        <p className="text-sm text-blue-900">
          <strong>Interactive Video Player:</strong> This simulated video demonstrates key entrepreneurship concepts. In production, this would connect to your video hosting platform (YouTube, Vimeo, or custom CDN).
        </p>
      </div>
    </motion.div>
  );
}
