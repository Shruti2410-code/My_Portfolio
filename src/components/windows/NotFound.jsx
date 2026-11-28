export default function NotFound() {
  return (
    <div className="not-found-overlay" role="dialog" aria-label="404.exe">
      <section className="not-found-window">
        <header className="not-found-window__titlebar">
          <span className="not-found-window__title">404.exe</span>
          <span className="not-found-window__close" aria-hidden="true">
            &times;
          </span>
        </header>
        <div className="not-found-window__body">
          <pre className="not-found-window__trace">
            <code>
              <span className="not-found-window__exception">
                Exception in thread &quot;main&quot; java.lang.NullPointerException:
              </span>
              {'\n'}
              {'  this page doesn\'t exist (yet).\n'}
              {'    at Portfolio.render(404.java:1)\n'}
              {'    at Visitor.wrongTurn(Link.java:42)'}
            </code>
          </pre>
          <p className="not-found-window__message">
            Don&apos;t worry, no bugs were harmed. Let&apos;s get you back.
          </p>
          <a className="not-found-window__home" href="/">
            Back to home
          </a>
        </div>
      </section>
    </div>
  );
}
