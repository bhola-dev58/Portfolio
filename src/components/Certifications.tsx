import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Award, ExternalLink, X, Eye, FileText } from "lucide-react";
import { useCertifications } from "@/lib/api";
import { Certification } from "@/lib/initialData";

interface PreviewCertState {
  title: string;
  issuer: string;
  url?: string;
  thumbnail?: string;
  verifyUrl?: string;
}

export const Certifications = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });
  const { data: certifications = [] } = useCertifications();
  const [previewCert, setPreviewCert] = useState<PreviewCertState | null>(null);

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
      <div className="container px-0 mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Certifications & <span className="text-gradient">Achievements</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {certifications.length === 0 ? (
              <p className="col-span-full text-center text-muted-foreground">No certifications found.</p>
            ) : (
              certifications.map((cert: Certification, index: number) => {
                const cardKey = cert.id || (cert as Certification & { _id?: string })._id || `cert-${index}`;
                const externalHref = cert.verifyUrl || (cert.url && cert.url !== "#" ? cert.url : undefined);
                const cardThumbnail = cert.thumbnail || (isImageAsset(cert.url) ? cert.url : undefined);

                return (
                  <motion.div
                    key={cardKey}
                    initial={{ opacity: 0, y: 16 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.03, y: -4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  >
                    <Card
                      onClick={() =>
                        setPreviewCert({
                          title: cert.name,
                          issuer: cert.issuer,
                          url: cert.url,
                          thumbnail: cert.thumbnail,
                          verifyUrl: cert.verifyUrl,
                        })
                      }
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setPreviewCert({
                            title: cert.name,
                            issuer: cert.issuer,
                            url: cert.url,
                            thumbnail: cert.thumbnail,
                            verifyUrl: cert.verifyUrl,
                          });
                        }
                      }}
                      className="overflow-hidden card-shadow bg-card/90 backdrop-blur-sm border-2 border-border hover:border-secondary/80 hover:shadow-secondary/25 hover:shadow-2xl transition-all duration-300 h-full group cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {/* Inline Default Certificate Visual Thumbnail */}
                      {cardThumbnail && (
                        <div className="relative w-full h-48 bg-white dark:bg-slate-950/90 border-b border-border/60 overflow-hidden p-2 flex items-center justify-center">
                          <img
                            src={cardThumbnail}
                            alt={`${cert.name} preview`}
                            loading="lazy"
                            className="w-full h-full object-contain rounded group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div className="flex items-start gap-3.5">
                          <div className="p-2.5 rounded-full bg-secondary/10 group-hover:bg-secondary/20 transition-all shrink-0">
                            <Award className="w-5 h-5 text-secondary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-base sm:text-lg font-semibold text-foreground mb-1 group-hover:text-secondary transition-colors break-words">
                              {cert.name}
                            </h3>
                            <p className="text-sm text-muted-foreground mb-3">{cert.issuer}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-border/50 text-xs font-semibold text-secondary">
                          <span className="inline-flex items-center gap-1 group-hover:underline">
                            <Eye className="w-3.5 h-3.5" /> Preview Certificate
                          </span>
                          {cert.verifyUrl ? (
                            <a
                              href={cert.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 text-amber-500 hover:text-amber-400 hover:underline"
                              title="Verify credential"
                            >
                              Verify <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          ) : externalHref ? (
                            <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-secondary transition-colors" />
                          ) : null}
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03, y: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="mt-12 text-center"
          >
            <div className="inline-block bg-card/90 backdrop-blur-sm p-6 rounded-2xl border-2 border-border hover:border-primary/80 shadow-xl hover:shadow-primary/20 transition-all duration-300">
              <h3 className="text-xl font-bold mb-3 text-primary">Hobbies & Interests</h3>
              <p className="text-muted-foreground font-medium">Chess • Traveling • Open Source</p>
            </div>
          </motion.div>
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
