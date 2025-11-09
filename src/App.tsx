import Button from "./components/Button";
import IconComponent from "./components/IconComponent";
import ToastNotification from "./components/ToastNotification";
import IdleTimerComponent from "./components/IdleTimerComponent";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  return (
    <div>
      <h1>React Extensions Demo</h1>

      <section>
        <h2>React Icons</h2>
        <p className="row">
          <IconComponent />
          <Button onClick={() => toast.info("Кнопка натиснута")}>
            Натисни мене
          </Button>
        </p>
      </section>

      <section>
        <h2>React Toastify</h2>
        <ToastNotification />
      </section>

      <section>
        <h2>React Idle Timer</h2>
        <IdleTimerComponent />
      </section>

      {/* Глобальний контейнер для всіх тостів */}
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}
