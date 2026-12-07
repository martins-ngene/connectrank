import { useState, useEffect, useCallback, useRef } from 'react';
import { Header } from './components/Header';
import { PitchBar } from './components/PitchBar';
import { WeightSliders } from './components/WeightSliders';
import { CandidateCard } from './components/CandidateCard';
import { Pagination } from './components/Pagination';
import { DMModal } from './components/DMModal';
import { CSVUploadModal } from './components/CSVUploadModal';
import { TermsModal } from './components/TermsModal';
import { StatBanner } from './components/StatBanner';
import { HeroSection } from './components/HeroSection';
import { HowItWorks } from './components/HowItWorks';
import { ComparisonSection } from './components/ComparisonSection';
import { FAQSection } from './components/FAQSection';
import { WatermarkFooter } from './components/WatermarkFooter';
import { CTABand } from './components/CTABand';
import { SectionHeading } from './components/ui/SectionHeading';
import { useTheme } from './hooks/useTheme';
import { gsap, motionEnabled, ScrollTrigger, scrollToId, setScrollLocked, startSmoothScroll } from './lib/motion';
import { Candidate, UploadResponse } from './types';
import { fetchHealth, fetchRecommendations, purgeSessionData } from './services/api';
import { Sparkles, AlertCircle, RefreshCw, ShieldCheck, Upload } from 'lucide-react';
import clsx from 'clsx';
import * as Sentry from '@sentry/react';

const PAGE_SIZE = 6;

export function App() {
  const { theme, toggleTheme, isDark } = useTheme();
  const [pitch, setPitch] = useState('Senior Backend Engineer Python AWS');
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);

  // Filter & Weighting State
  const [semanticWeight, setSemanticWeight] = useState(0.6);
  const [authorityWeight, setAuthorityWeight] = useState(0.4);
  const [topK, setTopK] = useState(15);
  const [minAuthority, setMinAuthority] = useState<number | undefined>(undefined);
  const [remoteOnly, setRemoteOnly] = useState(false);

  // Session & Modal State
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [totalIndexed, setTotalIndexed] = useState<number>(0);
  const [secondsRemaining, setSecondsRemaining] = useState<number | null>(null);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [selectedCandidateForDM, setSelectedCandidateForDM] = useState<Candidate | null>(null);
  const [isPurging, setIsPurging] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Show transient toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const ready = true;
  const workspaceRef = useRef<HTMLElement>(null);

  const scrollToRecommender = () => scrollToId('recommender');

  // Smooth scrolling for the whole page
  useEffect(() => startSmoothScroll(), []);

  // Freeze page scroll while any sheet is open
  const anyModalOpen = isUploadOpen || isTermsOpen || !!selectedCandidateForDM;
  useEffect(() => {
    setScrollLocked(anyModalOpen);
  }, [anyModalOpen]);

  // Generic reveal for [data-reveal] blocks, the workspace window tilt, and pausing off-screen illustrations
  useEffect(() => {
    if (!ready || !motionEnabled()) return;
    const ctx = gsap.context(() => {
      gsap.set('[data-reveal]', { y: 36, autoAlpha: 0 });
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%',
        once: true,
        onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, stagger: 0.08, duration: 1.2, ease: 'expo.out', overwrite: true }),
      });
      if (workspaceRef.current) {
        gsap.fromTo(
          '.ws-window',
          { rotateX: 14, scale: 0.92, y: 60, transformPerspective: 1800, transformOrigin: '50% 0%' },
          {
            rotateX: 0,
            scale: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: { trigger: workspaceRef.current, start: 'top 95%', end: 'top 15%', scrub: 0.8 },
          },
        );
      }
    });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('ill-paused', !e.isIntersecting)),
      { rootMargin: '120px' },
    );
    document.querySelectorAll('.hiw-art').forEach((el) => io.observe(el));
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      window.clearTimeout(refresh);
      io.disconnect();
      ctx.revert();
    };
  }, [ready]);

  // 1. Initial health check & demo profile count
  useEffect(() => {
    fetchHealth()
      .then((h) => {
        if (!sessionId) {
          const count = h.demo_profiles_indexed || 0;
          setTotalIndexed(count);
          if (count > 0) {
            executeSearch(pitch);
          }
        }
      })
      .catch((e) => {
        console.warn('Backend health check error:', e);
      });
  }, [sessionId]);

  // 2. Fetch recommendations
  const executeSearch = useCallback(async (
    searchPitch: string,
    overrideRemoteOnly?: boolean,
    overrideSessionId?: string | null
  ) => {
    if (!searchPitch.trim()) return;
    setIsLoading(true);
    setError(null);
    const activeRemoteOnly = overrideRemoteOnly !== undefined ? overrideRemoteOnly : remoteOnly;
    const activeSessionId = overrideSessionId !== undefined ? overrideSessionId : sessionId;

    try {
      const results = await fetchRecommendations({
        pitch: searchPitch,
        top_k: topK,
        semantic_weight: semanticWeight,
        authority_weight: authorityWeight,
        session_id: activeSessionId,
        min_authority: minAuthority,
        remote_only: activeRemoteOnly,
      });
      setCandidates(results);
      setCurrentPage(1);
    } catch (err: any) {
      if (import.meta.env.VITE_SENTRY_DSN) {
        Sentry.captureException(err);
      }
      setError(err.message || 'Failed to fetch recommendations. Please verify the API server is running.');
    } finally {
      setIsLoading(false);
    }
  }, [topK, semanticWeight, authorityWeight, sessionId, minAuthority, remoteOnly]);

  // Session timer countdown
  useEffect(() => {
    if (!secondsRemaining || secondsRemaining <= 0) return;
    const interval = setInterval(() => {
      setSecondsRemaining((prev) => (prev && prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsRemaining]);

  // Handle successful upload
  const handleUploadSuccess = async (res: UploadResponse) => {
    setSessionId(res.session_id);
    setTotalIndexed(res.profiles_indexed);
    setSecondsRemaining(res.seconds_until_expiry);
    showToast(`Uploaded & indexed ${res.profiles_indexed} profiles in RAM session!`);
    // Automatically query and render recommendations using the new session ID immediately
    await executeSearch(pitch, remoteOnly, res.session_id);
    // Smooth scroll down to the recommender results section
    setTimeout(() => scrollToId('recommender'), 150);
  };

  // Handle GDPR purge
  const handlePurgeSession = async () => {
    if (!sessionId) {
      showToast('No custom data to purge — you are browsing the anonymized demo dataset.');
      return;
    }
    setIsPurging(true);
    try {
      await purgeSessionData(sessionId);
      setSessionId(null);
      setSecondsRemaining(null);
      showToast('All session data and vector indices were purged from RAM.');
      // Refetch demo health
      const h = await fetchHealth();
      setTotalIndexed(h.demo_profiles_indexed);
      if (h.demo_profiles_indexed > 0) {
        executeSearch(pitch, remoteOnly, null);
      } else {
        setCandidates([]);
      }
    } catch (e: any) {
      showToast('Session already expired or purged.');
      setSessionId(null);
      setCandidates([]);
    } finally {
      setIsPurging(false);
    }
  };

  const handleResetWeights = () => {
    setSemanticWeight(0.6);
    setAuthorityWeight(0.4);
    setMinAuthority(undefined);
    setTopK(15);
    setRemoteOnly(false);
  };

  const handleToggleRemoteOnly = (enabled: boolean) => {
    setRemoteOnly(enabled);
    executeSearch(pitch, enabled);
  };

  const totalPages = Math.ceil(candidates.length / PAGE_SIZE);

  return (
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-paper text-ink transition-colors duration-500">
      {/* Toast */}
      {toastMessage && (
        <div
          role="status"
          className="glass animate-rise fixed inset-x-4 bottom-5 z-[65] mx-auto flex max-w-md items-center gap-2.5 rounded-full py-2.5 pr-5 pl-2.5 text-[0.82rem] text-ink sm:bottom-8"
        >
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mint/15 text-mint">
            <ShieldCheck className="size-4" />
          </span>
          <span>{toastMessage}</span>
        </div>
      )}

      <Header
        sessionId={sessionId}
        profileCount={totalIndexed}
        onOpenUpload={() => setIsUploadOpen(true)}
        onPurgeSession={handlePurgeSession}
        onOpenTerms={() => setIsTermsOpen(true)}
        isPurging={isPurging}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        ready={ready}
      />

      <main>
        <HeroSection onOpenUpload={() => setIsUploadOpen(true)} onScrollToRecommender={scrollToRecommender} ready={ready} />

        {/* Interactive workspace */}
        <section ref={workspaceRef} id="recommender" className="relative scroll-mt-20 py-24 md:py-36">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <SectionHeading
                index="01"
                eyebrow="Workspace"
                lines={['Candidate Search', '& Ranking.']}
                gradientLine={1}
                description="Search target roles or skills. Profiles are scored by semantic match and hiring authority in session RAM."
              />
              <div data-reveal className="shrink-0">
                <button
                  onClick={() => setIsUploadOpen(true)}
                  className="group relative inline-flex h-[3.25rem] items-center gap-2 overflow-hidden rounded-full bg-solid px-6 text-[0.92rem] font-medium text-on-solid"
                >
                  <span className="absolute inset-0 translate-y-full rounded-full bg-flow transition-transform duration-700 ease-[var(--ease-apple)] group-hover:translate-y-0" aria-hidden="true" />
                  <Upload className="relative size-4 group-hover:text-white" />
                  <span className="relative transition-colors group-hover:text-white">Upload CSV</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-[1240px] px-3 md:mt-20 md:px-5">
            <div className="ws-window overflow-hidden rounded-[32px] bg-surface ring-1 ring-line shadow-[0_50px_120px_-50px_rgba(11,18,32,0.45)] will-change-transform">
              {/* window chrome */}
              <div className="flex items-center justify-between gap-3 border-b border-line bg-paper-2/50 px-4 py-3 sm:px-5">
                <div className="flex items-center gap-3">
                  <span className="hidden gap-1.5 sm:flex" aria-hidden="true">
                    <span className="size-3 rounded-full bg-[#ff5f57]" />
                    <span className="size-3 rounded-full bg-[#febc2e]" />
                    <span className="size-3 rounded-full bg-[#28c840]" />
                  </span>
                  <span className="font-mono text-[0.72rem] text-muted">connectrank / workspace</span>
                </div>
                <span
                  className={clsx(
                    'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.66rem] tracking-[0.06em] uppercase',
                    sessionId ? 'bg-mint/12 text-[#148a5d] dark:text-mint' : 'bg-flow/10 text-flow',
                  )}
                >
                  <span className={clsx('size-1.5 animate-pulse rounded-full', sessionId ? 'bg-mint' : 'bg-flow')} />
                  {sessionId ? 'Your network · in RAM' : 'Demo network'}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:h-[min(860px,calc(100dvh-7rem))] lg:min-h-[640px] lg:grid-cols-12">
                {/* Controls */}
                <aside
                  data-lenis-prevent
                  className="thin-scroll flex flex-col gap-4 border-line p-4 sm:p-5 lg:col-span-5 lg:overflow-y-auto lg:border-r xl:col-span-4"
                >
                  <PitchBar
                    onSearch={(p) => {
                      setPitch(p);
                      executeSearch(p);
                    }}
                    isLoading={isLoading}
                    initialValue={pitch}
                  />
                  <StatBanner candidates={candidates} totalIndexed={totalIndexed} sessionId={sessionId} secondsRemaining={secondsRemaining} />
                  <WeightSliders
                    semanticWeight={semanticWeight}
                    authorityWeight={authorityWeight}
                    topK={topK}
                    minAuthority={minAuthority}
                    remoteOnly={remoteOnly}
                    onChangeWeights={(sem, auth) => {
                      setSemanticWeight(sem);
                      setAuthorityWeight(auth);
                    }}
                    onChangeTopK={setTopK}
                    onChangeMinAuthority={setMinAuthority}
                    onChangeRemoteOnly={handleToggleRemoteOnly}
                    onReset={handleResetWeights}
                  />
                </aside>

                {/* Results */}
                <div className="flex min-h-0 flex-col border-t border-line lg:col-span-7 lg:border-t-0 xl:col-span-8">
                  <div id="results-section" className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[1.02rem] font-medium tracking-[-0.02em] text-ink">Recommended Connections</h3>
                      <span className="rounded-full bg-ink/5 px-2.5 py-0.5 font-mono text-[0.68rem] text-muted">
                        {candidates.length} {candidates.length === 1 ? 'match' : 'matches'}
                      </span>
                      {totalPages > 1 && (
                        <span className="rounded-full bg-flow/10 px-2.5 py-0.5 font-mono text-[0.68rem] text-flow">
                          Page {currentPage} of {totalPages}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => executeSearch(pitch)}
                      disabled={isLoading}
                      className="group flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.78rem] text-muted transition-colors hover:bg-ink/5 hover:text-ink"
                    >
                      <RefreshCw className={clsx('size-3.5 transition-transform duration-700', isLoading ? 'animate-spin' : 'group-hover:rotate-180')} />
                      <span className="hidden sm:inline">Refresh Ranking</span>
                    </button>
                  </div>

                  {error && (
                    <div className="mx-4 mt-3 flex shrink-0 items-center gap-2 rounded-2xl bg-rose/10 p-3 text-[0.8rem] text-rose ring-1 ring-rose/25 sm:mx-6">
                      <AlertCircle className="size-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div data-lenis-prevent className="thin-scroll min-h-[320px] flex-1 overflow-y-auto bg-paper-2/40 p-4 sm:p-6 lg:min-h-0">
                    {isLoading && candidates.length === 0 && (
                      <div className="grid grid-cols-1 gap-3.5 xl:grid-cols-2">
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <div key={n} className="h-48 animate-pulse rounded-[22px] bg-ink/[0.05]" style={{ animationDelay: `${n * 90}ms` }} />
                        ))}
                      </div>
                    )}

                    {candidates.length > 0 && (
                      <div className={clsx('grid grid-cols-1 gap-3.5 transition-opacity duration-500 xl:grid-cols-2', isLoading && 'opacity-50')}>
                        {candidates.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE).map((candidate, idx) => {
                          const globalRank = (currentPage - 1) * PAGE_SIZE + idx + 1;
                          return (
                            <CandidateCard
                              key={`${candidate.name}-${globalRank}-${currentPage}`}
                              candidate={candidate}
                              rank={globalRank}
                              index={idx}
                              onDraftDM={(c) => setSelectedCandidateForDM(c)}
                            />
                          );
                        })}
                      </div>
                    )}

                    {!isLoading && candidates.length === 0 && !sessionId && totalIndexed === 0 && (
                      <div className="flex h-full flex-col items-center justify-center p-6 text-center sm:p-10">
                        <span className="grid size-16 place-items-center rounded-full bg-gradient-to-br from-flow to-sky text-white shadow-[0_14px_30px_-10px_rgba(47,107,255,0.7)]">
                          <Upload className="size-7" />
                        </span>
                        <h3 className="mt-5 text-[1.3rem] font-medium tracking-[-0.025em] text-ink">Upload Your LinkedIn Network</h3>
                        <p className="mt-2 max-w-md font-mono text-[0.78rem] leading-[1.75] text-muted">
                          Upload your exported <code className="text-flow">Connections.csv</code> to begin ranking contacts by skill relevance and hiring authority. Your data is analyzed strictly in volatile RAM with zero disk persistence.
                        </p>
                        <button
                          onClick={() => setIsUploadOpen(true)}
                          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-flow px-5 text-[0.86rem] font-medium text-white shadow-[0_10px_24px_-10px_rgba(47,107,255,0.8)] transition-transform active:scale-95"
                        >
                          <Upload className="size-4" />
                          <span>Upload Connections.csv</span>
                        </button>
                      </div>
                    )}

                    {!isLoading && candidates.length === 0 && (sessionId || totalIndexed > 0) && !error && (
                      <div className="flex h-full flex-col items-center justify-center p-6 text-center sm:p-10">
                        <Sparkles className="size-8 text-flow" />
                        <h3 className="mt-3 text-[1.1rem] font-medium tracking-[-0.02em] text-ink">No matching connections found</h3>
                        <p className="mt-1 max-w-sm text-[0.82rem] text-muted">Try adjusting your pitch query or relaxing the minimum authority filter.</p>
                      </div>
                    )}
                  </div>

                  {candidates.length > PAGE_SIZE && (
                    <div className="shrink-0 border-t border-line px-4 py-3 sm:px-6">
                      <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalItems={candidates.length}
                        pageSize={PAGE_SIZE}
                        onPageChange={(page) => {
                          setCurrentPage(page);
                          scrollToId('results-section', 'nearest');
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <HowItWorks onOpenUpload={() => setIsUploadOpen(true)} />
        <ComparisonSection onScrollToRecommender={scrollToRecommender} />
        <FAQSection />
        <CTABand onScrollToRecommender={scrollToRecommender} onOpenUpload={() => setIsUploadOpen(true)} />
      </main>

      <WatermarkFooter
        onOpenUpload={() => setIsUploadOpen(true)}
        onOpenTerms={() => setIsTermsOpen(true)}
        onScrollToRecommender={scrollToRecommender}
      />

      <DMModal
        candidate={selectedCandidateForDM}
        pitch={pitch}
        isOpen={!!selectedCandidateForDM}
        onClose={() => setSelectedCandidateForDM(null)}
      />
      <CSVUploadModal isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} onUploadSuccess={handleUploadSuccess} />
      <TermsModal
        isOpen={isTermsOpen}
        onClose={() => setIsTermsOpen(false)}
        sessionId={sessionId}
        onPurgeSession={handlePurgeSession}
        isPurging={isPurging}
      />
    </div>
  );
}
