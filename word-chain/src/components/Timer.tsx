
import { useState, useEffect } from "react";

const Timer = () => {

    const [time, setTime] = useState(15);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {

        if (!isRunning || time <= 0) return;

        const interval = setInterval(() => {
            setTime((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);

    }, [isRunning, time]);

    const handleStart = () => {
        setIsRunning(true);
    };

    const handlePause = () => {
        setIsRunning(false);
    };

    const handleReset = () => {
        setIsRunning(false);
        setTime(15);
    };

    return (
        <div>
            <h2>{time} segundos</h2>

            <button onClick={handleStart}>Iniciar</button>
            <button onClick={handlePause}>Pausar</button>
            <button onClick={handleReset}>Reiniciar</button>

            {time === 0 && <p>¡Tiempo terminado!</p>}
        </div>
    );
};

export default Timer;
