"use client";
import { useState } from "react";
import BrandLogo from "@/components/common/BrandLogo";
import StickyMainMenu from "../layout/StickyMainMenu";
import useGlobalContext from "@/hooks/useContext";
import { CroseIconTwo } from "@/svg";

const OffCanvasPanelTwo = () => {
    const { isSecondaryOffcanvasOpen, toggleSecondaryOffcanvas } = useGlobalContext();
    const [menuOpenTemp, setMenuOpenTemp] = useState(false);

    const handleClose = () => {
        toggleSecondaryOffcanvas();

        setMenuOpenTemp(true);

        setTimeout(() => {
            setMenuOpenTemp(false);
        }, 2000);
    };

    return (
        <div
            className={`tp-offcanvas-2-area p-relative pps-offcanvas-two 
            ${isSecondaryOffcanvasOpen ? "menu-open" : ""} 
            ${menuOpenTemp ? "menu-open-temp" : ""}`}
        >
            <style>{`
                .pps-offcanvas-two .tp-offcanvas-2-left {
                    width: 100% !important;
                    max-width: 520px !important;
                    padding: 32px 30px !important;
                }
                .pps-offcanvas-two .tp-header-logo {
                    width: 100% !important;
                    margin-bottom: 30px !important;
                }
                .pps-offcanvas-two .tp-offcanvas-menu ul li {
                    margin-bottom: 8px !important;
                }
                .pps-offcanvas-two .tp-offcanvas-menu ul li > a {
                    font-size: clamp(22px, 2.8vw, 34px) !important;
                    line-height: 1.45 !important;
                    padding: 4px 0 !important;
                    font-weight: 600 !important;
                }
                .pps-offcanvas-two .tp-offcanvas-menu ul li ul.tp-submenu li a {
                    font-size: 16px !important;
                    line-height: 1.6 !important;
                }
            `}</style>
            <div className="offcanvas-bg"></div>

            <div className="tp-offcanvas-2-wrapper offcanvas-menu">
                <div className="tp-offcanvas-2-left">
                    <div className="tp-header-logo d-flex justify-content-between align-items-center mb-30">
                        <BrandLogo
                            logo1Width={150}
                            logo1Height={40}
                            logo2Width={150}
                            logo2Height={40}
                        />
                        <span
                            onClick={handleClose}
                            className={`hamburger-close-btn ${isSecondaryOffcanvasOpen ? "active" : ""}`}
                            style={{ cursor: "pointer" }}
                        >
                            <CroseIconTwo />
                        </span>
                    </div>

                    <div className="tp-offcanvas-menu counter-row">
                        <nav>
                            <StickyMainMenu />
                        </nav>
                    </div>

                    <span
                        onClick={handleClose}
                        className="hamburger-close-btn hamburger-mobile-close-btn d-md-none"
                    >
                        CLOSE
                    </span>
                </div>
            </div>
        </div>
    );
};

export default OffCanvasPanelTwo;
