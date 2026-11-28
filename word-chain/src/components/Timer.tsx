
import { useState, useEffect, useImperativeHandle, forwardRef } from "react";
import './styles/Timer.css'

export type TimerHandle = {
    start: () => void;
    pause: () => void;
    reset: () => void;
    restart: () => void;
};

type TimerProps = {
    initialTime: number;
    onFinish: () => void;
};


export const Timer = forwardRef<TimerHandle, TimerProps>
    (( { initialTime, onFinish }: TimerProps, ref) => {

    const [time, setTime] = useState(initialTime);
    const [isRunning, setIsRunning] = useState(false);

    useImperativeHandle(ref, () => ({
            start: () => setIsRunning(true),
            pause: () => setIsRunning(false),
            reset: () => {
                setIsRunning(false);
                setTime(initialTime);
            },
            restart: () => {
                setTime(initialTime);
                setIsRunning(true);
            }
    }));


    useEffect(() => {

        if (!isRunning || time <= 0) return;

        const interval = setInterval(() => {
            setTime((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);

    }, [isRunning, time]);

    // Notificar a Game cuando el tiempo termina.
    useEffect(() => {
        if (time === 0) {
            onFinish();
        }
    }, [time, onFinish]);

    const getTimerColor = () => {
        if (time > 10) return "green";
        if (time > 5) return "yellow";
        return "red";
    };
   return (
    <div className={`timer-display timer-${getTimerColor()}`}>
        <span className="timer-label">TIC TAC</span>
        <h2>{String(time).padStart(2, '0')}</h2>
    </div>
);
});

export default Timer;
