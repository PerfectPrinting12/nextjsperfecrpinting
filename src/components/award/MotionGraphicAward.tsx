import { ArrowIconEight, ArrowIconFive } from "@/svg/ArrowIcons";
import { motionGraphicawardsData } from "@/data/awards-data";
import SmartLink from "../common/SmartLink";

const MotionGraphicAward = () => {
    return (
        <div id="highlights" className="cs-awards-area pt-130 pb-160 px-3 px-md-5">
            <div className="container-fluid container-1886">
                {/* Header */}
                <div className="row align-items-end">
                    <div className="col-lg-3">
                        <div className="mg-awards-subtitle-wrap mb-80 tp_fade_anim" data-delay=".3">
                            <span className="ca-team-subtitle text-uppercase d-block mb-15">
                                <span>[ </span>How It Works<span> ]</span>
                            </span>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="mg-awards-title-wrap ml-20 mb-20">
                            <h2 className="mg-awards-title tp-ff-sequel-bold-head lh-1 reveal-text">4 Simple</h2>
                            <span className="mg-awards-title-sm tp-ff-sequel-bold-head">&amp; Fast Steps</span>
                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div
                            className="mg-awards-title mb-80 d-flex justify-content-lg-end tp_fade_anim"
                            data-delay=".5"
                            data-fade-from="bottom"
                            data-ease="bounce"
                        >
                            <div className="tp-btn-group tp-btn-group-transparent-2">
                                <SmartLink className="tp-btn-circle" href="/contact">
                                    <ArrowIconFive />
                                </SmartLink>
                                <SmartLink className="tp-btn z-index-1" href="/contact">
                                    Discover now
                                </SmartLink>
                                <SmartLink className="tp-btn-circle" href="/contact">
                                    <ArrowIconFive />
                                </SmartLink>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Awards list */}
                <div className="row">
                    <div className="col-xxl-9 offset-xxl-3">
                        <div className="mg-awards-item-wrap ml-0 ml-xxl-4 mp-awards-item-wrap pt-30 cs-awards-item-wrap fix px-2 px-md-3">
                            {motionGraphicawardsData.map((award, index) => (
                                <div key={index} className="right-item-animetion">
                                    <div className="mp-awards-item d-flex justify-content-between align-items-center gap-4 px-2">
                                        <div className="mp-awards-left mb-20" style={{ maxWidth: "78%" }}>
                                            <span className="count" style={{ display: "inline-flex", alignItems: "flex-start", gap: "10px", lineHeight: 1.4 }}>
                                                <span style={{ flexShrink: 0, marginTop: "4px" }}><ArrowIconEight /></span>
                                                <span>{award.description}</span>
                                            </span>
                                            <span>{award.title}</span>
                                        </div>
                                        <div className="mp-awards-right mb-20 flex-shrink-0">
                                            <span>{award.year}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MotionGraphicAward;