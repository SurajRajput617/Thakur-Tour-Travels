import Link from "next/link";
export default function NotFound() {
  return (
    <section className="section"><div className="wrap">
      <h1>Page not found</h1>
      <p className="lead">That page does not exist or has moved.</p>
      <p><Link className="btn btn-primary" href="/">Back to home</Link></p>
    </div></section>
  );
}
