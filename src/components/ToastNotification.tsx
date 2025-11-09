import { toast } from "react-toastify";
import Button from "./Button";
import { FaCheckCircle, FaExclamationTriangle, FaTimesCircle } from "react-icons/fa";

export default function ToastNotification() {
  const showSuccess = () => toast.success("Успішна дія!");
  const showWarning = () => toast.warning("Попередження для користувача.");
  const showError = () => toast.error("Виникла помилка.");

  return (
    <div className="row">
      <Button onClick={showSuccess}><FaCheckCircle />&nbsp;Успіх</Button>
      <Button onClick={showWarning}><FaExclamationTriangle />&nbsp;Попередження</Button>
      <Button onClick={showError}><FaTimesCircle />&nbsp;Помилка</Button>
    </div>
  );
}
