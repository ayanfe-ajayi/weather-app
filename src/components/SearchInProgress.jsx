import loadingIcon from "../assets/icon-loading.svg";

function SearchInProgress() {
  return (
    <div className="search-in-progress">
      <img src={loadingIcon} alt="Loading icon" className="loading-icon" />
      <p>Search in progress</p>
    </div>
  );
}
