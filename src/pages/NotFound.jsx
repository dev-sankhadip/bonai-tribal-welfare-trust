import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container not-found__inner">
        <span className="not-found__code">404</span>
        <p className="eyebrow">This path has wandered off</p>
        <h1>We can’t find<br /><em>that page.</em></h1>
        <p>The page may have moved, or the link may be out of date.</p>
        <div className="not-found__actions">
          <Link className="button" to="/"><ArrowLeft size={16} /> Back to home</Link>
          <Link className="text-link" to="/contact">Let us know <ArrowUpRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}
