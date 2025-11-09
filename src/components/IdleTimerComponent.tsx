import { useEffect, useState } from "react";
import { useIdleTimer } from "react-idle-timer";
import { toast } from "react-toastify";
import Button from "./Button";

export default function IdleTimerComponent() {
  const [remaining, setRemaining] = useState<number>(10); // сек
  const [idle, setIdle] = useState<boolean>(false);

  const onIdle = () => {
    setIdle(true);
    toast.info("Ви були неактивні 10 секунд");
  };

  const onActive = () => {
    setIdle(false);
  };

  const { reset, getRemainingTime } = useIdleTimer({
    timeout: 10_000,       // 10 секунд
    onIdle,
    onActive,
    throttle: 500,
    crossTab: false,
  });

  // Тікання відліку на екрані
  useEffect(() => {
    // одразу оновимо, щоб не чекати перший інтервал
    setRemaining(Math.max(0, Math.ceil(getRemainingTime() / 1000)));

    const id = setInterval(() => {
      setRemaining(Math.max(0, Math.ceil(getRemainingTime() / 1000)));
    }, 500);

    return () => clearInterval(id);
  }, [getRemainingTime]);

  return (
    <div>
      <p>Система відстежує вашу активність і показує повідомлення при простої &gt; 10 сек.</p>
      <div className="row">
        <Button
          onClick={() => {
            reset();
            // після ручного скидання одразу оновимо відлік і статус
            setIdle(false);
            setRemaining(Math.max(0, Math.ceil(getRemainingTime() / 1000)));
          }}
        >
          Скинути таймер
        </Button>

        <span>
          Залишилось: <b>{remaining} сек</b>
        </span>
        <span>
          Статус: <b>{idle ? "Idle" : "Active"}</b>
        </span>
      </div>
    </div>
  );
}
