import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { useSeo } from "@/hooks/useSeo";

const NotFound = () => {
  const location = useLocation();
  useSeo({ title: "Page not found", description: "The page you are looking for could not be found." });

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="eyebrow mb-3">Error 404</p>
      <h1 className="text-4xl font-semibold md:text-5xl">This page could not be found.</h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">
        It may have moved or no longer exist. Try one of the main sections below.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="btn-primary">Home</Link>
        <Link to="/countries" className="btn-line">Country corridors</Link>
        <Link to="/contact#request" className="btn-cta">Request Manpower</Link>
      </div>
    </section>
  );
};

export default NotFound;
