import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">404 / PAGE NOT FOUND</span>
      <h1>This page took<br />a wrong turn.</h1>
      <p>The page you’re looking for isn’t here.</p>
      <Link className="button button-primary" to="/"><ArrowLeft size={16} /> Back to home</Link>
    </main>
  );
}
