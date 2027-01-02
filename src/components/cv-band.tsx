import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function CvBand() {
  return (
    <section aria-label="Interactive CV">
      <div className="border-t border-b hairline">
        <div className="container py-16 md:py-20 text-center">
          <p className="section-label mb-4">The short version</p>
          <h2 className="heading-2 mb-4">My experience, at a glance.</h2>
          <p className="lead mx-auto mb-9">
Explore my professional background, technical experience, and qualifications in a downloadable cv.
          </p>
          <Link href="/cv" className="btn-delicate">
            Open the interactive CV
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
