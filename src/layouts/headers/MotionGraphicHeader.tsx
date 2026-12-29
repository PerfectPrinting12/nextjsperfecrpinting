"use client";
import TopAnnouncementBar from "./subComponents/TopAnnouncementBar";
import OffCanvasPanelTwo from "@/components/offcanvus/OffCanvasPanelTwo";
import OffCanvasPanel from "@/components/offcanvus/OffCanvasPanel";
import HeaderMenu from "@/components/layout/HeaderMenu";
import BrandLogo from "@/components/common/BrandLogo";
import SmartLink from "@/components/common/SmartLink";
import useStickyHeader from "@/hooks/useStickyHeader";
import { ButtonArrowIcon, SearchIcon } from "@/svg";
import useGlobalContext from "@/hooks/useContext";

const MotionGraphicHeader = () => {
    const { toggleSearch, togglePrimaryOffcanvas, toggleSecondaryOffcanvas } = useGlobalContext();
    const isSticky = useStickyHeader(20);

    return (
        <>
            <header>
                <TopAnnouncementBar />
                <div
                    className={`tp-header-area mg-header-style header-transparent ${isSticky ? "header-sticky" : ""}`}
                    style={{ top: isSticky ? "0px" : "38px" }}
                >
                    <div className="container-fluid px-3 px-md-4 px-xl-5">
                        <div className="row align-items-center">
                            {/* 1. Brand Logo on the LEFT */}
                            <div className="col-xxl-3 col-xl-2 col-6">
                                <div className="tp-header-logo d-flex align-items-center">
                                    <BrandLogo />
                                </div>
                            </div>

                            {/* 2. Menu in the CENTER */}
                            <div className="col-xxl-6 col-xl-7 d-none d-xl-block">
                                <div className="tp-main-menu d-flex justify-content-center">
                                    <nav className="tp-mobile-menu-active">
                                        <HeaderMenu />
                                    </nav>
                                </div>
                            </div>

                            {/* 3. Actions on the RIGHT */}
                            <div className="col-xxl-3 col-xl-3 col-6">
                                <div className="tp-header-right d-flex justify-content-end align-items-center">
                                    <button onClick={toggleSearch} className="tp-header-search-btn tp-search-click" aria-label="Search">
                                        <SearchIcon />
                                    </button>
                                    <SmartLink className="tp-btn tp-btn-border-black ml-15 tp-ff-inter d-none d-sm-inline-block" href="/contact">
                                        <span>
                                            <span className="text-1">Get Quote</span>
                                            <span className="text-2">Get Quote</span>
                                        </span>{" "}
                                        <i>
                                            <ButtonArrowIcon />
                                            <ButtonArrowIcon />
                                        </i>
                                    </SmartLink>
                                    <button onClick={togglePrimaryOffcanvas} className="tp-menu-bar tp-header-sidebar-btn tp-header-sidebar-btn-bg ml-10" aria-label="Toggle Navigation">
                                        <span></span>
                                        <span></span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* -- sticky-menu-area hamburger trigger -- */}
                <button onClick={toggleSecondaryOffcanvas} id="header-sticky" className={`hamburger-open-btn tp-header-sidebar-btn hamburger-sticky-menu ${isSticky ? "header-sticky" : ""}`} aria-label="Sticky Menu">
                    <span></span>
                    <span></span>
                </button>
            </header>

            {/* primary off canvas */}
            <OffCanvasPanel />

            {/* off canvas 2 */}
            <OffCanvasPanelTwo />
        </>
    );
};

export default MotionGraphicHeader;
