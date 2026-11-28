export default function NotFound() {
  return (
    <div className="crash-404" role="dialog" aria-label="404.java — page not found">
      <section className="crash-404__card">
        <header className="crash-404__tabbar">
          <span className="crash-404__dots" aria-hidden="true">
            <span className="crash-404__dot crash-404__dot--red" />
            <span className="crash-404__dot crash-404__dot--amber" />
            <span className="crash-404__dot crash-404__dot--green" />
          </span>
          <span className="crash-404__tab">404.java</span>
        </header>

        <div className="crash-404__body">
          <pre className="crash-404__trace">
            <code>
              <span className="crash-404__exception">
                Exception in thread &quot;main&quot; java.lang.NullPointerException:
              </span>
              {'\n'}
              {'  this page doesn\'t exist (yet).\n'}
              {'    at Portfolio.render(404.java:1)\n'}
              {'    at Visitor.wrongTurn(Link.java:42)'}
            </code>
          </pre>
          <p className="crash-404__message">
            Don&apos;t worry, no bugs were harmed. Let&apos;s get you back.
          </p>
          <a className="crash-404__cta" href="/">
            Back to Workspace
          </a>
        </div>
      </section>
    </div>
  );
}
