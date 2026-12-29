"use client";
import { footerMenuData } from "@/data/footer-data";
import { getCurrentYear } from "@/utils/getCurrentYear";
import { trackEvent } from "@/lib/analytics";
import Link from "next/link";

const ShopFooter = () => {
    return (
        <footer>
            <style>{`
                .pps-dark-shop-footer {
                    background-color: #09090b !important;
                    color: #ffffff !important;
                    opacity: 1 !important;
                    visibility: visible !important;
                }
                .pps-dark-shop-footer * {
                    opacity: 1 !important;
                }
                .pps-dark-shop-footer .shop-footer-title {
                    color: #ffffff !important;
                    margin-bottom: 18px;
                }
                .pps-dark-shop-footer .shop-footer-widget ul li {
                    margin-bottom: 10px;
                }
                .pps-dark-shop-footer .shop-footer-widget ul li a {
                    color: #a1a1aa !important;
                    transition: color 0.2s ease;
                    text-decoration: none;
                    overflow-wrap: anywhere;
                    word-break: break-word;
                }
                .pps-dark-shop-footer .shop-footer-widget-4 {
                    padding-left: 48px !important;
                }
                @media (max-width: 1199px) {
                    .pps-dark-shop-footer .shop-footer-widget-4 {
                        padding-left: 20px !important;
                    }
                }
                .pps-dark-shop-footer .shop-footer-widget ul li a:hover {
                    color: #ffffff !important;
                }
                .pps-dark-shop-footer .shop-footer-widget {
                    border-color: rgba(255, 255, 255, 0.1) !important;
                }
                .pps-dark-shop-footer .shop-footer-bigtext,
                .pps-dark-shop-footer .shop-footer-bigtext a {
                    color: #ffffff !important;
                    text-decoration: none;
                }
                .pps-dark-shop-footer .shop-footer-copyright-wrap {
                    border-top: 1px solid rgba(255, 255, 255, 0.1) !important;
                    padding: 20px 0;
                }
                .pps-dark-shop-footer .shop-footer-copyright,
                .pps-dark-shop-footer .shop-footer-copyright a {
                    color: #a1a1aa !important;
                    text-decoration: none;
                }
            `}</style>
            <div className="shop-footer-area shop-footer-bg pps-dark-shop-footer">
                <div className="container">
                    <div className="row">
                        {footerMenuData.map((section, index) => (
                            <div key={section.id} className="col-lg-3 col-md-3 col-sm-6 col-6">
                                <div className={`shop-footer-widget shop-footer-widget-${index + 1} pt-85 pb-40`}>
                                    <h4 className="shop-footer-title tp-ff-inter fw-600">
                                        {section.title}
                                    </h4>
                                    <ul className="list-unstyled mb-0 p-0">
                                        {section.links.map((link, idx) => {
                                            const isExternal = link.href.startsWith("http");
                                            const handleLinkClick = () => {
                                                if (link.href.startsWith("tel:")) trackEvent("phone_click", { cta_placement: "footer" });
                                                else if (link.href.startsWith("mailto:")) trackEvent("email_click", { cta_placement: "footer" });
                                                else if (link.href.includes("whatsapp")) trackEvent("whatsapp_click", { cta_placement: "footer" });
                                            };
                                            return (
                                                <li key={idx}>
                                                    {isExternal ? (
                                                        <a
                                                            href={link.href}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            onClick={handleLinkClick}
                                                        >
                                                            {link.label}
                                                        </a>
                                                    ) : (
                                                        <Link href={link.href} onClick={handleLinkClick}>
                                                            {link.label}
                                                        </Link>
                                                    )}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* BIG BRAND TEXT */}
                <div className="container-fluid container-1886">
                    <div className="row">
                        <div className="col-12 text-center">
                            <h2
                                className="shop-footer-bigtext fix pt-45 pb-20 tp-ff-jost fw-600 text-uppercase"
                                style={{ fontSize: "clamp(38px, 10vw, 175px)", lineHeight: 1 }}
                            >
                                <Link href="/">PERFECT PRINTING</Link>
                            </h2>
                        </div>
                    </div>
                </div>

                {/* COPYRIGHT */}
                <div className="shop-footer-copyright-wrap">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-lg-6 col-md-6 col-sm-5">
                                <div className="shop-footer-copyright mb-10">
                                    <span>&copy; Perfect Printing Solution | <span className="update-year">{getCurrentYear()}</span></span>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-6 col-sm-7">
                                <div className="shop-footer-copyright text-sm-end mb-10">
                                    <span>
                                        Shop 16, Sunny Plaza, New Chali, Karachi &bull; 11:00 AM &ndash; 7:00 PM &bull; <Link href="tel:+923072920710">+92 307 2920710</Link>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default ShopFooter;
