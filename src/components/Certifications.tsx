import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Award, ExternalLink, X, Eye, FileText, ArrowLeft, ArrowRight } from "lucide-react";
import { useCertifications } from "@/lib/api";
import { Certification } from "@/lib/initialData";

const MAX_VISIBLE = 6;

interface PreviewCertState {
  title: string;
  issuer: string;
  url?: string;
  thumbnail?: string;
  verifyUrl?: string;
}

export const Certifications = ({ showAll = false }: { showAll?: boolean }) => {
  const { data: certifications = [] } = useCertifications();
  const [previewCert, setPreviewCert] = useState<PreviewCertState | null>(null);
  const visibleCertifications = showAll ? certifications : certifications.slice(0, MAX_VISIBLE);
  const hasMore = !showAll && certifications.length > MAX_VISIBLE;

  useEffect(() => {
    if (!previewCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewCert]);

  const isImageAsset = (url?: string) =>
    Boolean(url && (/\.(jpg|jpeg|png|webp|gif|svg)($|\?)/i.test(url) || url.startsWith("data:image/")));

  const isPdfAsset = (url?: string) =>
    Boolean(url && (/\.pdf($|\?)/i.test(url) || url.startsWith("data:application/pdf")));

  return (
    <section id="certifications" className="py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="container px-0 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
        >
          {showAll && (
            <div className="max-w-6xl mx-auto mb-6">
              <Link
                to="/"
                state={{ scrollTo: "certifications" }}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-secondary transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Home</span>
              </Link>
            </div>
          )}

          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Certifications & <span className="text-gradient">Achievements</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {visibleCertifications.length === 0 ? (
              <p className="col-span-full text-center text-muted-foreground">No certifications found.</p>
            ) : (
              visibleCertifications.map((cert: Certification, index: number) => {
                const cardKey = cert.id || (cert as Certification & { _id?: string })._id || `cert-${index}`;
                const externalHref = cert.verifyUrl || (cert.url && cert.url !== "#" ? cert.url : undefined);
                const cardThumbnail = cert.thumbnail || (isImageAsset(cert.url) ? cert.url : undefined);
                const formatBadge = isPdfAsset(cert.url) ? "PDF Certificate" : isImageAsset(cert.url) ? "Certificate" : "Credential";

                return (
                  <motion.div
                    key={cardKey}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.35) }}
                    className="h-full"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewCert({
                          title: cert.name,
                          issuer: cert.issuer,
                          url: cert.url,
                          thumbnail: cert.thumbnail,
                          verifyUrl: cert.verifyUrl,
                        })
                      }
                      className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border/80 bg-card/90 text-left shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary/70 hover:shadow-[0_8px_30px_rgba(14,165,233,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                      {/* Certificate Preview Cover (matches ProjectCard aspect-[16/10]) */}
                      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-slate-100/80 dark:bg-slate-950/85 border-b border-border/60 flex items-center justify-center">
                        {cardThumbnail ? (
                          <img
                            src={cardThumbnail}
                            alt={`${cert.name} preview`}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <Award className="h-10 w-10 text-secondary/70 transition-transform duration-300 group-hover:scale-110" />
                        )}
                      </div>

                      {/* Card Body (matches ProjectCard text scale & spacing) */}
                      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                        <div className="flex min-h-[2.5rem] items-center">
                          <h3 className="line-clamp-2 w-full text-sm font-bold text-card-foreground transition-colors group-hover:text-secondary">
                            {cert.name}
                          </h3>
                        </div>

                        <div className="mt-0.5 flex min-h-[1.25rem] items-center">
                          <p className="line-clamp-1 w-full text-xs leading-snug text-muted-foreground">
                            {cert.issuer}
                          </p>
                        </div>

                        <div className="mt-2 flex min-h-[1.375rem] flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 rounded-full border border-secondary/30 bg-secondary/10 px-2 py-0.5 text-[10px] font-medium text-secondary">
                            <Award className="h-2.5 w-2.5 shrink-0" />
                            <span>{formatBadge}</span>
                          </span>
                          {cert.verifyUrl && (
                            <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                              Verified
                            </span>
                          )}
                        </div>

                        <div className="mt-auto border-t border-border/60 pt-2.5">
                          <div className="flex min-h-[1.25rem] items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-secondary group-hover:underline">
                              <Eye className="h-3 w-3 shrink-0" />
                              <span>Preview Certificate</span>
                            </span>
                            {cert.verifyUrl ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-500">
                                <span>Verify</span>
                                <ExternalLink className="h-3 w-3 shrink-0" />
                              </span>
                            ) : externalHref ? (
                              <ExternalLink className="h-3 w-3 shrink-0 text-muted-foreground transition-colors group-hover:text-secondary" />
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </button>
                  </motion.div>
                );
              })
            )}
          </div>

          {hasMore && (
            <div className="mt-8 text-center">
              <Link
                to="/certifications"
                className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-secondary/10 px-5 py-2 text-xs sm:text-sm font-semibold text-secondary shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary hover:text-secondary-foreground hover:shadow-md"
              >
                <span>See More</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}

          {!showAll && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45 }}
              className="mt-10 text-center"
            >
              <div className="inline-block bg-card/90 backdrop-blur-md px-5 py-3.5 sm:px-6 sm:py-4 rounded-2xl border border-border/80 hover:border-primary/70 shadow-sm hover:shadow-[0_8px_30px_rgba(249,115,22,0.18)] transition-all duration-300">
                <h3 className="text-sm font-bold mb-1.5 text-primary">Hobbies & Interests</h3>
                <p className="text-xs leading-snug text-muted-foreground font-medium">Chess • Traveling • Open Source</p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Interactive Certificate PDF / Image Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <div
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm cursor-pointer"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-preview-title"
              className="relative w-full max-w-4xl bg-card border-2 border-border shadow-2xl rounded-2xl p-4 sm:p-6 max-h-[90vh] flex flex-col cursor-default"
            >
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-border mb-4">
                <div className="min-w-0">
                  <h3 id="cert-preview-title" className="text-lg sm:text-xl font-bold text-foreground break-words">
                    {previewCert.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground font-medium mt-0.5">
                    Issued by: {previewCert.issuer}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                  className="p-2 rounded-full bg-muted/80 hover:bg-muted text-foreground transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Document / Image Preview Container (always prefer crisp rendered image) */}
              <div className="w-full h-[58vh] sm:h-[65vh] rounded-xl overflow-hidden bg-muted/30 border border-border flex items-center justify-center p-2">
                {isImageAsset(previewCert.thumbnail) || isImageAsset(previewCert.url) ? (
                  <img
                    src={
                      isImageAsset(previewCert.url)
                        ? previewCert.url
                        : previewCert.thumbnail
                    }
                    alt={previewCert.title}
                    className="w-full h-full object-contain rounded-lg"
                  />
                ) : isPdfAsset(previewCert.url) ? (
                  <iframe
                    src={`${previewCert.url}#toolbar=1&view=FitH`}
                    className="w-full h-full rounded-lg border-0 bg-white"
                    title={previewCert.title}
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-6 space-y-3 max-w-md">
                    <FileText className="w-12 h-12 text-muted-foreground" />
                    <p className="text-sm font-medium text-foreground">
                      Inline document preview is unavailable for this credential link.
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Use the button below to view or verify the original certificate in a new tab.
                    </p>
                  </div>
                )}
              </div>

              {/* Modal Footer Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border mt-4">
                <p className="text-xs text-muted-foreground">
                  Press Esc or click outside to close.
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {previewCert.url && previewCert.url !== "#" && (
                    <a
                      href={previewCert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs transition-colors border border-border"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Open Full View
                    </a>
                  )}
                  {(previewCert.verifyUrl || (previewCert.url && previewCert.url !== "#")) && (
                    <a
                      href={previewCert.verifyUrl || previewCert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90 shadow-md text-xs transition-all"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />{" "}
                      {previewCert.verifyUrl ? "Verify Credential (Wingspan)" : "Open Verification Link"}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
