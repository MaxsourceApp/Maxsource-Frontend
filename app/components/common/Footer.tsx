import Link from "next/link";
import type { HeaderData } from "../../lib/header-menu";
import { getLocalPageHref } from "../../lib/page-routes";
import MegaMenuArrow from "./MegaMenuArrow";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { title: "Who We Are", slug: "about-us" },
      { title: "Career", slug: "remote-teams" },
      { title: "Partner With Us", slug: "remote-teams" },
      { title: "Work", slug: "work" },
      { title: "Blog", slug: "blog" },
      { title: "Contact Us", slug: "contact" },
    ],
  },
  {
    title: "Web & CMS Development",
    links: [
      { title: "Laravel Development", slug: "laravel-development" },
      { title: "CodeIgniter Development", slug: "codeigniter-development" },
      { title: "Python Development", slug: "python-development" },
      { title: "Ruby on Rails Development", slug: "ruby-on-rails-development" },
      { title: "WordPress Development", slug: "wordpress-development" },
      { title: "PHP Web Development", slug: "php-web-development" },
    ],
  },
  {
    title: "Mobile App Development",
    links: [
      { title: "iOS App Development", slug: "mobile-app-development" },
      { title: "Android App Development", slug: "mobile-app-development" },
      { title: "Swift App Development", slug: "mobile-app-development" },
      { title: "iPad App Development", slug: "mobile-app-development" },
      { title: "Hybrid App Development", slug: "mobile-app-development" },
      { title: "Flutter App Development", slug: "mobile-app-development" },
      { title: "React Native App Development", slug: "mobile-app-development" },
      { title: "Kotlin App Development", slug: "mobile-app-development" },
      { title: "Ionic App Development", slug: "mobile-app-development" },
      { title: "Xamarin App Development", slug: "mobile-app-development" },
    ],
  },
  {
    title: "Ecommerce Development",
    links: [
      { title: "Magento Development", slug: "ecommerce-development" },
      { title: "Shopify Design and Development", slug: "ecommerce-development" },
      { title: "WooCommerce Development", slug: "ecommerce-development" },
    ],
  },
  {
    title: "Digital Marketing",
    links: [
      { title: "Search Engine Optimization", slug: "digital-marketing" },
      { title: "Lead Generation Services", slug: "digital-marketing" },
      { title: "Social Media Optimization", slug: "digital-marketing" },
      { title: "Pay Per Click (PPC) Marketing", slug: "digital-marketing" },
      { title: "Email Marketing", slug: "digital-marketing" },
      { title: "Landing Page", slug: "digital-marketing" },
    ],
  },
  {
    title: "Virtual Assistance",
    links: [
      { title: "Administration Assistance", slug: "virtual-assistance-services" },
      { title: "Virtual Marketing", slug: "virtual-assistance-services" },
      { title: "Internet Research Assistants", slug: "virtual-assistance-services" },
    ],
  },
  {
    title: "AI Solutions",
    links: [
      { title: "AI-ML Developers", slug: "ai-solutions" },
      { title: "AI Automation", slug: "ai-solutions" },
    ],
  },
  {
    title: "Healthcare Outsourcing",
    links: [
      { title: "Medical Coding Services", slug: "healthcare-outsourcing" },
      { title: "Medical AR Representative", slug: "healthcare-outsourcing" },
      { title: "Medical Biller", slug: "healthcare-outsourcing" },
      { title: "RCM Specialist", slug: "healthcare-outsourcing" },
    ],
  },
];

function pageHref(slug: string) {
  return getLocalPageHref(`/${slug}`);
}

function SocialLink({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      className="site-footer__social-link"
      href={`https://${label === "X" ? "x" : label.toLowerCase()}.com`}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

export default function Footer({ headerData }: { headerData: HeaderData | null }) {
  return (
    <footer className="site-footer">
      <div className="site-footer__content">
        <div className="site-footer__intro">
          <div className="site-footer__top">
            <div className="site-footer__about">
              <Link
                className="site-footer__brand"
                href="/"
                aria-label={`${headerData?.siteName || "Maxsource"} home`}
              >
                {headerData?.logo ? (
                  // WordPress hosts this image, so it is loaded without Next image optimization.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={headerData.logo} alt={headerData.siteName} />
                ) : (
                  <>
                    <span className="site-footer__brand-mark">
                      <strong>MAX</strong>
                      <small>SOURCE</small>
                    </span>
                    <span className="site-footer__brand-caption">MAXSOURCE</span>
                  </>
                )}
              </Link>
              <p>
                Maxsource Technologies provides AI automation, custom software
                development, dedicated offshore development teams, healthcare
                technology, ecommerce development, and digital marketing services
                to businesses across the United States and global markets.
              </p>
              <div className="site-footer__socials" aria-label="Social media">
                <SocialLink label="Facebook">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M15.3633 0H2.63672C1.18295 0 0 1.18295 0 2.63672V15.3633C0 16.817 1.18295 18 2.63672 18H7.94531V11.6367H5.83594V8.47266H7.94531V6.32812C7.94531 4.58336 9.36461 3.16406 11.1094 3.16406H14.3086V6.32812H11.1094V8.47266H14.3086L13.7812 11.6367H11.1094V18H15.3633C16.817 18 18 16.817 18 15.3633V2.63672C18 1.18295 16.817 0 15.3633 0Z"
                      fill="#8F8D87"
                    />
                  </svg>
                </SocialLink>

                <SocialLink label="X"><svg width="18" height="17" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.1583 0H16.915L10.8925 6.88333L17.9775 16.25H12.43L8.085 10.5692L3.11333 16.25H0.355L6.79667 8.8875L0 0H5.68833L9.61583 5.1925L14.1583 0ZM13.1908 14.6H14.7183L4.85833 1.56333H3.21917L13.1908 14.6Z" fill="#8F8D87"/>
                  </svg>
                </SocialLink>

                <SocialLink label="Instagram"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 1.8025C12.67 1.8025 12.9867 1.8125 14.0417 1.86083C16.7517 1.98417 18.0175 3.27 18.1408 5.96C18.1892 7.01417 18.1983 7.33083 18.1983 10.0008C18.1983 12.6717 18.1883 12.9875 18.1408 14.0417C18.0167 16.7292 16.7542 18.0175 14.0417 18.1408C12.9867 18.1892 12.6717 18.1992 10 18.1992C7.33 18.1992 7.01333 18.1892 5.95917 18.1408C3.2425 18.0167 1.98333 16.725 1.86 14.0408C1.81167 12.9867 1.80167 12.6708 1.80167 10C1.80167 7.33 1.8125 7.01417 1.86 5.95917C1.98417 3.27 3.24667 1.98333 5.95917 1.86C7.01417 1.8125 7.33 1.8025 10 1.8025ZM10 0C7.28417 0 6.94417 0.0116667 5.8775 0.06C2.24583 0.226667 0.2275 2.24167 0.0608333 5.87667C0.0116667 6.94417 0 7.28417 0 10C0 12.7158 0.0116667 13.0567 0.06 14.1233C0.226667 17.755 2.24167 19.7733 5.87667 19.94C6.94417 19.9883 7.28417 20 10 20C12.7158 20 13.0567 19.9883 14.1233 19.94C17.7517 19.7733 19.775 17.7583 19.9392 14.1233C19.9883 13.0567 20 12.7158 20 10C20 7.28417 19.9883 6.94417 19.94 5.8775C19.7767 2.24917 17.7592 0.2275 14.1242 0.0608333C13.0567 0.0116667 12.7158 0 10 0ZM10 4.865C7.16417 4.865 4.865 7.16417 4.865 10C4.865 12.8358 7.16417 15.1358 10 15.1358C12.8358 15.1358 15.135 12.8367 15.135 10C15.135 7.16417 12.8358 4.865 10 4.865ZM10 13.3333C8.15917 13.3333 6.66667 11.8417 6.66667 10C6.66667 8.15917 8.15917 6.66667 10 6.66667C11.8408 6.66667 13.3333 8.15917 13.3333 10C13.3333 11.8417 11.8408 13.3333 10 13.3333ZM15.3383 3.4625C14.675 3.4625 14.1375 4 14.1375 4.6625C14.1375 5.325 14.675 5.8625 15.3383 5.8625C16.0008 5.8625 16.5375 5.325 16.5375 4.6625C16.5375 4 16.0008 3.4625 15.3383 3.4625Z" fill="#8F8D87"/>
                  </svg>
                </SocialLink>
                
                <SocialLink label="LinkedIn"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15.8333 0H4.16667C1.86583 0 0 1.86583 0 4.16667V15.8333C0 18.1342 1.86583 20 4.16667 20H15.8333C18.135 20 20 18.1342 20 15.8333V4.16667C20 1.86583 18.135 0 15.8333 0ZM6.66667 15.8333H4.16667V6.66667H6.66667V15.8333ZM5.41667 5.61C4.61167 5.61 3.95833 4.95167 3.95833 4.14C3.95833 3.32833 4.61167 2.67 5.41667 2.67C6.22167 2.67 6.875 3.32833 6.875 4.14C6.875 4.95167 6.2225 5.61 5.41667 5.61ZM16.6667 15.8333H14.1667V11.1633C14.1667 8.35667 10.8333 8.56917 10.8333 11.1633V15.8333H8.33333V6.66667H10.8333V8.1375C11.9967 5.9825 16.6667 5.82333 16.6667 10.2008V15.8333Z" fill="#8F8D87"/>
                  </svg>
                </SocialLink>
              </div>
            </div>

            <address className="site-footer__contact">
              <a href="mailto:info@maxsourceworld.com">
                <span aria-hidden="true">
                  <svg
                    width="14"
                    height="11"
                    viewBox="0 0 14 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M13.7348 3.46719C13.8414 3.38242 14 3.46172 14 3.5957V9.1875C14 9.91211 13.4121 10.5 12.6875 10.5H1.3125C0.587891 10.5 0 9.91211 0 9.1875V3.59844C0 3.46172 0.155859 3.38516 0.265234 3.46992C0.877734 3.9457 1.68984 4.55 4.47891 6.57617C5.05586 6.99727 6.0293 7.8832 7 7.87773C7.97617 7.88594 8.96875 6.98086 9.52383 6.57617C12.3129 4.55 13.1223 3.94297 13.7348 3.46719ZM7 7C7.63438 7.01094 8.54766 6.20156 9.00703 5.86797C12.6355 3.23477 12.9117 3.00508 13.7484 2.34883C13.907 2.22578 14 2.03437 14 1.83203V1.3125C14 0.587891 13.4121 0 12.6875 0H1.3125C0.587891 0 0 0.587891 0 1.3125V1.83203C0 2.03437 0.0929687 2.22305 0.251563 2.34883C1.08828 3.00234 1.36445 3.23477 4.99297 5.86797C5.45234 6.20156 6.36562 7.01094 7 7Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                info@maxsourceworld.com
              </a>
              <a href="tel:+18556003777">
                <span aria-hidden="true">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M13.6005 9.89272L10.538 8.58022C10.4072 8.52446 10.2618 8.51272 10.1237 8.54674C9.98562 8.58077 9.86232 8.65873 9.77238 8.76889L8.41613 10.4259C6.28762 9.42235 4.57466 7.70939 3.57109 5.58088L5.22812 4.22463C5.33851 4.13486 5.41663 4.01157 5.45067 3.87342C5.48472 3.73527 5.47283 3.58979 5.4168 3.45901L4.1043 0.39651C4.0428 0.255528 3.93405 0.140421 3.79678 0.0710369C3.65951 0.00165297 3.50233 -0.0176587 3.35234 0.0164318L0.508594 0.672682C0.363992 0.706073 0.234977 0.787492 0.142607 0.90365C0.0502374 1.01981 -3.33104e-05 1.16384 1.65599e-08 1.31225C1.65599e-08 8.32592 5.68476 13.9998 12.6875 13.9998C12.836 13.9998 12.9801 13.9496 13.0963 13.8572C13.2125 13.7649 13.2939 13.6358 13.3273 13.4912L13.9836 10.6474C14.0175 10.4967 13.9977 10.3389 13.9278 10.2011C13.8579 10.0634 13.7422 9.95434 13.6005 9.89272Z"
                        fill="currentColor"
                      />
                    </svg>
                </span>
                +1 855-600-3777
              </a>
              <p>
                <span aria-hidden="true">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M8.53329 0C5.59254 0 3.19995 2.39259 3.19995 5.33334C3.19995 6.21616 3.42067 7.09147 3.84026 7.86784L8.24164 15.8281C8.30023 15.9342 8.41189 16 8.53329 16C8.6547 16 8.76636 15.9342 8.82495 15.8281L13.228 7.86522C13.6459 7.09147 13.8666 6.21613 13.8666 5.33331C13.8666 2.39259 11.474 0 8.53329 0ZM8.53329 8C7.06292 8 5.86664 6.80372 5.86664 5.33334C5.86664 3.86297 7.06292 2.66669 8.53329 2.66669C10.0037 2.66669 11.2 3.86297 11.2 5.33334C11.2 6.80372 10.0037 8 8.53329 8Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                <span>276 Fifth Avenue, 704-1746,<br />New York, NY 10001</span>
              </p>
            </address>
          </div>
        </div>

        <nav className="site-footer__navigation" aria-label="Footer navigation">
          {footerGroups.map((group) => (
            <section className="site-footer__group" key={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link.title}>
                    <Link href={pageHref(link.slug)}>
                      {link.title}
                      <MegaMenuArrow className="site-footer__menu-arrow" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>
      </div>

      <div className="site-footer__bottom">
        <div className="site-footer__bottom-inner">
          <p>Copyright © 2026 Maxsource Technologies. All Rights Reserved</p>
          <nav aria-label="Legal and regional links">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/sitemap">Sitemap</Link>
            <Link href="/global">Global</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
