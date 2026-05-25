import './footer.css'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      {/* Main content row */}
      <div className="footer__main">
        <div className="footer__container">
          {/* Brand column */}
          <div className="footer__brand">
            <span className="footer__logo">TECHSPEC</span>
            <p className="footer__copyright">
              © {currentYear} TECHSPEC. ENGINEERED FOR<br />PERFORMANCE.
            </p>
          </div>

          {/* SOPORTE */}
          <div className="footer__col">
            <h4 className="footer__col-title">SOPORTE</h4>
            <ul className="footer__list">
              <li><a href="#" className="footer__link">SUPPORT</a></li>
              <li><a href="#" className="footer__link">TECHNICAL SPECS</a></li>
            </ul>
          </div>

          {/* LEGAL */}
          <div className="footer__col">
            <h4 className="footer__col-title">LEGAL</h4>
            <ul className="footer__list">
              <li><a href="#" className="footer__link">PRIVACY POLICY</a></li>
              <li><a href="#" className="footer__link">TERMS OF SERVICE</a></li>
            </ul>
          </div>

          {/* PEDIDOS */}
          <div className="footer__col">
            <h4 className="footer__col-title">PEDIDOS</h4>
            <ul className="footer__list">
              <li><a href="#" className="footer__link">RETURNS</a></li>
              <li><a href="#" className="footer__link">SHIPPING</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
