import { ArrowIcon } from './ArrowIcon'

const currentYear = new Date().getFullYear()

export function SiteFooter() {
  return (
    <footer className="site-footer page-wrap">
      <a className="brand" href="#top" aria-label="Muhammad Zia, back to top">
        <span className="brand__mark">MZ</span>
        <span className="brand__name">Muhammad Zia</span>
      </a>
      <span className="site-footer__note">
        Video / Design / Content <span>—</span> Made with intention
      </span>
      <a className="site-footer__top" href="#top">
        Back to top <ArrowIcon direction="up-right" />
      </a>
      <span className="site-footer__copyright">
        © {currentYear} Muhammad Zia
      </span>
    </footer>
  )
}
