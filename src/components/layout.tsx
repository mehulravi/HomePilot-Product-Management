import { Link, useLocation } from "@tanstack/react-router";
import {
  ArrowUpRight,
  House,
  RotateCcw,
  FileText,
  Menu,
  X,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { useState, useEffect, useRef, type ReactNode } from "react";
import { useDemo } from "./demo-provider";
import { Saathi } from "./saathi";
export const moduleLinks = [
  { path: "/futureproof", name: "FutureProof" },
  { path: "/hometwin", name: "HomeTwin" },
  { path: "/quote-dna", name: "Quote DNA" },
  { path: "/consensus", name: "Consensus" },
  { path: "/decision-rehearsal", name: "Decision Rehearsal" },
] as const;
export function Layout({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const { reset, ready, storageError } = useDemo();
  const location = useLocation();
  useEffect(() => setMenu(false), [location.pathname]);
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand" aria-label="HomePilot home">
            <span className="brand-icon">
              <House size={23} />
            </span>
            <span>
              <span className="brand-parent">LIVSPACE</span>
              <strong>
                HomePilot<span className="brand-dot">.</span>
              </strong>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "active" }}>
              Overview
            </Link>
            {moduleLinks.map((m) => (
              <Link key={m.path} to={m.path} activeProps={{ className: "active" }}>
                {m.name}
              </Link>
            ))}
          </nav>
          <Link to="/report" className="report-link">
            <FileText size={16} /> My report <ArrowUpRight size={15} />
          </Link>
          <button
            className="icon-button menu-button"
            onClick={() => setMenu(!menu)}
            aria-label={menu ? "Close navigation" : "Open navigation"}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        {menu && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <Link to="/">Overview</Link>
            {moduleLinks.map((m) => (
              <Link key={m.path} to={m.path}>
                {m.name}
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="footer-top">
          <Link to="/" className="footer-brand">
            HomePilot<span>.</span>
          </Link>
          <span>
            <ShieldCheck size={15} /> A little clarity. A more confident decision.
          </span>
          {ready && (
            <button className="text-button" onClick={() => setResetOpen(true)}>
              <RotateCcw size={14} /> Reset demo
            </button>
          )}
        </div>
        <p>
          Independent Product Management internship case study. Not an official Livspace product.
          All demonstration project data is illustrative.
        </p>
        <p className="photo-credit">
          Interior photography from Unsplash. Photos are visual references, not completed Livspace
          projects.
        </p>
        {storageError && (
          <p role="status">
            Your browser cannot save progress. You can still explore this demo in this session.
          </p>
        )}
      </footer>
      <Saathi />
      {resetOpen && (
        <Modal title="Start fresh?" onClose={() => setResetOpen(false)}>
          <p>This clears your saved scenarios, preferences and chat on this device.</p>
          <div className="actions">
            <button className="button secondary" onClick={() => setResetOpen(false)}>
              Keep my progress
            </button>
            <button
              className="button"
              onClick={() => {
                reset();
                setResetOpen(false);
              }}
            >
              Reset all demo data
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <Link to="/" className="back-link">
        Overview <ChevronRight size={14} /> {eyebrow}
      </Link>
      <span className="eyebrow">{eyebrow} · ILLUSTRATIVE EXPLORATION</span>
      <h1>{title}</h1>
      <p>{description}</p>
      {children}
    </div>
  );
}
export function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const previousFocus = document.activeElement;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const controls = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), [tabindex="0"]',
        );
        const first = controls?.[0];
        const last = controls?.[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", close);
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", close);
      document.body.style.overflow = old;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose]);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          autoFocus
          className="icon-button modal-close"
          onClick={onClose}
          aria-label="Close dialog"
        >
          <X />
        </button>
        <h2>{title}</h2>
        {children}
      </section>
    </div>
  );
}
export function useVisit(name: string) {
  const { state, update, ready } = useDemo();
  useEffect(() => {
    if (ready && !state.visited.includes(name)) update({ visited: [...state.visited, name] });
  }, [ready, name, state.visited]);
}
export function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="notice">
      <ShieldCheck size={18} />
      <p>{children}</p>
    </div>
  );
}
