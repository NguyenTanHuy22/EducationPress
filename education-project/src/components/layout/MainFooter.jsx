import { Link } from 'react-router'
import logo from '../../assets/logo.png'
import {
  getFooterBrand,
  getFooterContact,
  getFooterCopyright,
  getFooterGetHelpLinks,
  getFooterProgramLinks,
  getFooterSocialIconUrl,
  getFooterSocialLinks,
} from '../../api/api_data.js'

function FooterHeading({ children }) {
  return (
    <h4 className="mb-4 text-xl font-semibold uppercase tracking-wide text-ink">
      {children}
    </h4>
  )
}

function FooterLinkList({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item.id}>
          {item.href.startsWith('/') ? (
            <Link
              to={item.href}
              className="text-lg text-foreground transition hover:text-primary"
            >
              {item.label}
            </Link>
          ) : (
            <a
              href={item.href}
              className="text-lg text-foreground transition hover:text-primary"
            >
              {item.label}
            </a>
          )}
        </li>
      ))}
    </ul>
  )
}

export function MainFooter() {
  const footerBrand = getFooterBrand()
  const footerGetHelpLinks = getFooterGetHelpLinks()
  const footerProgramLinks = getFooterProgramLinks()
  const footerContact = getFooterContact()
  const footerSocialLinks = getFooterSocialLinks()
  const footerCopyright = getFooterCopyright()

  return (
    <footer className="mt-14 bg-canvas">
      <div className="container-default grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div>
          <Link to="/" className="mb-4 inline-flex items-center gap-2">
            <img src={logo} alt="EduPress" className="h-[30px] w-auto" />
          </Link>
          <p className="max-w-xs text-sm leading-6 text-foreground">
            {footerBrand.description}
          </p>
        </div>

        <div>
          <FooterHeading>Get Help</FooterHeading>
          <FooterLinkList items={footerGetHelpLinks} />
        </div>

        <div>
          <FooterHeading>Programs</FooterHeading>
          <FooterLinkList items={footerProgramLinks} />
        </div>

        <div>
          <FooterHeading>Contact Us</FooterHeading>
          <ul className="space-y-2.5 text-lg text-foreground">
            <li>
              <span className="font-medium text-ink">Address: </span>
              {footerContact.address}
            </li>
            <li>
              <span className="font-medium text-ink">Tel: </span>
              {footerContact.tel}
            </li>
            <li>
              <span className="font-medium text-ink">Mail: </span>
              <a
                href={`mailto:${footerContact.mail}`}
                className="transition hover:text-primary"
              >
                {footerContact.mail}
              </a>
            </li>
          </ul>
          <div className="mt-5 flex items-center gap-3">
            {footerSocialLinks.map((social) => (
              <a
                key={social.id}
                href={social.href}
                aria-label={social.label}
                className="opacity-90 transition hover:opacity-100"
              >
                <img
                  src={getFooterSocialIconUrl(social.iconKey)}
                  alt=""
                  className="h-5 w-5 object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-line py-5 text-center text-sm text-muted">
        {footerCopyright}
      </div>
    </footer>
  )
}
