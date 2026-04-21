import errorIcon from "../assets/icon-error.svg";
import retryIcon from "../assets/icon-retry.svg";
import "../styles/ErrorPage.css";

function ErrorPage({ message }) {
  return (
    <div className="error-page">
      <img src={errorIcon} alt="Error" className="error-icon" />
      <h2 className="error-heading">Something went wrong</h2>
      <p className="error-message">{message}</p>
      <button className="retry-button" onClick={() => window.location.reload()}>
        <img src={retryIcon} alt="Retry" />
        <span>Retry</span>
      </button>
    </div>
  );
}

export default ErrorPage;
