import useWindowSize from "./hooks/useWindowSize";
import "./App.css";

function App() {
  const { width, height } = useWindowSize();

  const isMobile = width < 768;

  return (
    <main className={isMobile ? "app mobile" : "app desktop"}>
      <section className="card">
        <h1>📺 StreamView</h1>

        <h2>
          {isMobile
            ? "Mobile Streaming Layout"
            : "Desktop Streaming Layout"}
        </h2>

        <div className="stats">
          <p>
            <strong>Width:</strong> {width}px
          </p>

          <p>
            <strong>Height:</strong> {height}px
          </p>
        </div>

        <div className="preview">
          {isMobile ? (
            <>
              <div className="video mobile-video"></div>
              <p>
                Mobile mode activated. Compact layout for smaller screens.
              </p>
            </>
          ) : (
            <>
              <div className="video desktop-video"></div>
              <p>
                Desktop mode activated. Full-size streaming experience.
              </p>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;