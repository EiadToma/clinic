'use client';

export default function ErrorPage({ reset }) {
  return (
    <div className="fullpageContainer" role="alert">
      <h2 className="title">Unable to load this page</h2>
      <p>Please try again.</p>
      <button type="button" className="create-btn" onClick={reset}>Try again</button>
    </div>
  );
}
