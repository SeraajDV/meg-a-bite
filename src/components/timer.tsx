"use client";
import { Pause, Play, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTimer } from "react-timer-hook";
import TimerButton from "./timer-button";
import { Button } from "./ui/button";

// Define props type for the component
interface TimerWithAudioAlarmProps {
  autoStart?: boolean;
}

export default function Timer({ autoStart = false }: TimerWithAudioAlarmProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isAlarmPlaying, setIsAlarmPlaying] = useState(false);

  // Initialize audio on mount
  useEffect(() => {
    audioRef.current = new Audio("/alarm.mp3");
    audioRef.current.loop = true;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.remove();
      }
    };
  }, []);

  const playAlarm = async () => {
    if (!audioRef.current) return;

    try {
      await audioRef.current.play();
      setIsAlarmPlaying(true);
    } catch (error) {
      console.error("Failed to play alarm:", error);
      // Fallback: Show a button to play the alarm manually
    }
  };

  const stopAlarm = () => {
    if (!audioRef.current) return;

    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setIsAlarmPlaying(false);
  };

  const handleRestart = (secondsToAdd: number) => {
    stopAlarm();
    const newTime = new Date();
    newTime.setSeconds(newTime.getSeconds() + secondsToAdd);
    restart(newTime, autoStart);
  };

  const expiryTimestamp = new Date();

  const { seconds, minutes, hours, isRunning, start, pause, resume, restart } =
    useTimer({
      expiryTimestamp,
      onExpire: () => playAlarm(),
      interval: 10,
      autoStart: false,
    });

  return (
    <div className="flex flex-1 flex-col items-center justify-center">
      <div className="grid auto-cols-max grid-flow-col gap-5 text-center">
        <div className="flex flex-col">
          <span className="countdown font-mono text-6xl">
            <span
              // @ts-expect-error --value is valid
              style={{ "--value": hours }}
              aria-live="polite"
              aria-label={hours}
            >
              {hours}
            </span>
          </span>
          hours
        </div>
        <div className="flex flex-col">
          <span className="countdown font-mono text-6xl">
            <span
              // @ts-expect-error --value is valid
              style={{ "--value": minutes }}
              aria-live="polite"
              aria-label={minutes}
            >
              {minutes}
            </span>
          </span>
          min
        </div>
        <div className="flex flex-col">
          <span className="countdown font-mono text-6xl">
            <span
              // @ts-expect-error --value is valid
              style={{ "--value": seconds }}
              aria-live="polite"
              aria-label={seconds}
            >
              {seconds}
            </span>
          </span>
          sec
        </div>
      </div>
      {isAlarmPlaying && <p className="text-foreground">STOPPU!!!</p>}
      <div className="m-5 flex gap-4">
        <TimerButton onClick={isRunning ? start : resume}>
          <Play />
        </TimerButton>
        <TimerButton onClick={pause}>
          <Pause />
        </TimerButton>
        <TimerButton
          onClick={() => {
            // Restarts to 5 minutes timer
            handleRestart(0);
          }}
        >
          <Square />
        </TimerButton>
      </div>
      <div className="flex flex-wrap justify-center gap-5">
        <Button
          onClick={() => {
            handleRestart(30);
          }}
        >
          30 sec
        </Button>
        <Button
          onClick={() => {
            handleRestart(60);
          }}
        >
          5 min
        </Button>
        <Button
          onClick={() => {
            handleRestart(600);
          }}
        >
          10 min
        </Button>
        <Button
          onClick={() => {
            handleRestart(1200);
          }}
        >
          20 min
        </Button>
        <Button
          onClick={() => {
            handleRestart(1800);
          }}
        >
          30 min
        </Button>
        <Button
          onClick={() => {
            handleRestart(2700);
          }}
        >
          45 min
        </Button>
        <Button
          onClick={() => {
            handleRestart(3600);
          }}
        >
          1 hour
        </Button>
      </div>
    </div>
  );
}
