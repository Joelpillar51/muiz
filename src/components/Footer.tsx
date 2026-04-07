const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-bottom">
        <div className="copyright">
          © {new Date().getFullYear()} Muizz Ayomide Olanrewaju. All rights reserved.
        </div>
      </div>

      <style>{`
        .footer {
          padding: 8rem 5% 4rem;
          background: transparent;
          border-top: 1px solid var(--color-border);
        }
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 2rem;
          border-top: 1px solid var(--color-border);
        }
        .copyright {
          font-size: 0.8rem;
          color: var(--color-text-muted);
        }
        @media (max-width: 768px) {
          .footer-bottom {
            flex-direction: column;
            gap: 2rem;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
