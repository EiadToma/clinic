import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="fullpageContainer">
      <h2 className="title">Page not found</h2>
      <p>This clinic page could not be found.</p>
      <Link href="/patients" className="nav-link">Return to patients</Link>
    </div>
  );
}
