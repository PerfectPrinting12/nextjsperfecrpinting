"use client";
import { CroseIcon } from '@/svg';
import PhotoProviderWrapper from '@/provider/PhotoProviderWrapper';
import BrandLogo from '@/components/common/BrandLogo';
import useGlobalContext from '@/hooks/useContext';
import MobileMenus from '../layout/MobileMenus';
import { PhotoView } from 'react-photo-view';
import { ImageDT } from '@/types/custom-dt';
import Image from 'next/image';
import Link from 'next/link';

const galleryImages: ImageDT[] = [
    { id: 1, imgSrc: "/assets/images/products/white-card-bags-laminated-1.webp" },
    { id: 2, imgSrc: "/assets/images/products/brown-kraft-paper-bags-1.webp" },
    { id: 3, imgSrc: "/assets/images/products/premium-visiting-cards-1.webp" },
    { id: 4, imgSrc: "/assets/images/products/vinyl-stickers-1.webp" }
];

const OffCanvasPanel = () => {
    const { isPrimaryOffcanvasOpen, togglePrimaryOffcanvas } = useGlobalContext();

    return (
        <>
            <div className="tp-offcanvas-area">
                <div className={`tp-offcanvas ${isPrimaryOffcanvasOpen ? "opened" : ""}`}>
                    <div className="tp-offcanvas-top d-flex align-items-center justify-content-between">
                        <div className="tp-offcanvas-logo">
                            <BrandLogo />
                        </div>
                        <div className="tp-offcanvas-close-btn">
                            <button onClick={togglePrimaryOffcanvas} className="close-btn">
                                <CroseIcon />
                            </button>
                        </div>
                    </div>
                    <div className="tp-offcanvas-content d-none d-xl-block">
                        <h3 className="tp-offcanvas-title">Perfect Printing</h3>
                        <p>Karachi&apos;s premier commercial offset &amp; custom packaging plant serving 500+ brands across Pakistan.</p>
                    </div>
                    <div className="tp-offcanvas-menu d-xl-none">
                        <nav>
                            <MobileMenus />
                        </nav>
                    </div>
                    <div className="tp-offcanvas-gallery d-none d-xl-block">
                        <div className="row gx-2">
                            <PhotoProviderWrapper>
                                {galleryImages.map((image: ImageDT) => (
                                    <div className="col-md-3 col-3" key={image.id}>
                                        <div className="tp-offcanvas-gallery-img fix" style={{ backgroundColor: "#f8fafc", borderRadius: "8px" }}>
                                            <PhotoView src={image.imgSrc}>
                                                <Image
                                                    style={{ width: "100%", height: "72px", objectFit: "contain" }}
                                                    width={82}
                                                    height={82}
                                                    src={image.imgSrc}
                                                    alt={`Printing product ${image.id}`}
                                                />
                                            </PhotoView>
                                        </div>
                                    </div>
                                ))}
                            </PhotoProviderWrapper>
                        </div>
                    </div>
                    <div className="tp-offcanvas-contact">
                        <h3 className="tp-offcanvas-title sm">Contact</h3>
                        <ul>
                            <li><Link href="tel:+923072920710">+92 307 2920710</Link></li>
                            <li><Link href="mailto:info@perfectprintingsolution.com">info@perfectprintingsolution.com</Link></li>
                            <li><Link href="/contact">Shop 16, Sunny Plaza, New Chali, Karachi</Link></li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* overlay */}
            <div
                onClick={togglePrimaryOffcanvas}
                className={`body-overlay ${isPrimaryOffcanvasOpen ? "apply" : ""}`}
            />
        </>
    );
};

export default OffCanvasPanel;
