import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="notfound-page">
      <div className="notfound-content">
        <div className="notfound-code">404</div>
        <h1 className="notfound-title">Page Not Found</h1>
        <p className="notfound-sub">
          Looks like this page wandered off. Let's get you back on track.
        </p>
        <Link to="/feed" className="btn btn-primary btn-lg">
          <ArrowLeft size={18} /> Back to Feed
        </Link>
      </div>
    </div>
  );
}
