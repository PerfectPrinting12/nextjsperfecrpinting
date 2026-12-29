import SmartLink from "@/components/common/SmartLink";
import { ArrowIcon, ButtonArrowIcon } from "@/svg";

const AboutIntro = () => {
    return (
        <div className="tp-about-title-wrap mb-30">
            <h2 className="tp-section-title tp-text-perspective">
                At Amazing Safar, we don&apos;t just organize tours — we craft
                unforgettable journeys through Pakistan&apos;s most breathtaking landscapes.
                <span className="tp-about-btn-transform d-inline-block ml-20">
                    <SmartLink className="tp-btn tp-ff-inter" href="/packages">
                        <span>
                            <span className="text-1">Our Packages</span>
                            <span className="text-2">Our Packages</span>
                        </span>
                        <i>
                            <ButtonArrowIcon />
                            <ButtonArrowIcon />
                        </i>
                    </SmartLink>
                </span>
            </h2>

            <div className="tp-about-subtitle-wrap mt-30">
                <span className="tp-about-subtitle">
                    <ArrowIcon /> Why Choose Amazing Safar
                </span>
            </div>
        </div>
    );
};

export default AboutIntro;
