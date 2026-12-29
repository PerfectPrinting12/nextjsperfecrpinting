import { ArrowIconSix } from "@/svg";

type ExperienceItem = {
    id: number;
    year: string;
    title: string;
    location: string;
    description: string;
    delay: number;
};

const experienceData: ExperienceItem[] = [
    {
        id: 1,
        year: "Pillar 01",
        title: "Precision Engineering",
        location: "100% Accuracy",
        description:
            "Every fold, every color, and every cut is executed with 100% accuracy.",
        delay: 0.3,
    },
    {
        id: 2,
        year: "Pillar 02",
        title: "Premium Quality",
        location: "Finest Materials",
        description:
            "We use only the finest materials, ensuring that your packaging feels as luxury as the product inside.",
        delay: 0.4,
    },
    {
        id: 3,
        year: "Pillar 03",
        title: "Customer-Centric Innovation",
        location: "Tailored Bundles",
        description:
            "Your business goals are our priority. We provide customized bundles—from startup kits to corporate essentials.",
        delay: 0.5,
    },
    {
        id: 4,
        year: "Pillar 04",
        title: "Swift Delivery",
        location: "2-5 Business Days",
        description:
            "We understand the value of time. Our streamlined production ensures your orders reach your doorstep right on time.",
        delay: 0.6,
    },
];

const AboutMeResumeTwo = () => {
    return (
        <div className="about-me-resume-area pt-115">
            <div className="container">
                <div className="row">
                    {/* Subtitle */}
                    <div className="col-lg-2">
                        <div className="tp-about-subtitle-wrap mb-20 mt-15">
                            <span className="tp-about-subtitle text-uppercase">
                                <ArrowIconSix /> What Drives Us
                            </span>
                        </div>
                    </div>

                    {/* Main Title */}
                    <div className="col-lg-7">
                        <div className="about-me-resume-content mb-20">
                            <h2 className="about-me-resume-maintitle text-uppercase reveal-text">
                                Our Core <br /> Pillars
                            </h2>
                        </div>
                    </div>

                    {/* Side Subtitle */}
                    <div className="col-lg-3">
                        <div className="about-me-subtitle-wrap d-flex justify-content-lg-end align-items-lg-end h-100">
                            <span className="tp-about-subtitle text-uppercase mb-30">
                                [ Our Values ]
                            </span>
                        </div>
                    </div>

                    {/* Experience Items */}
                    <div className="col-xl-10 offset-xl-2">
                        <div className="about-me-resume-wrap mt-40">
                            {experienceData.map((item) => (
                                <div
                                    key={item.id}
                                    className="about-me-resume-item tp_fade_anim"
                                    data-delay={item.delay}
                                >
                                    <div className="row">
                                        <div className="col-lg-2">
                                            <div className="about-me-resume-date mb-30">
                                                <span>{item.year}</span>
                                            </div>
                                        </div>
                                        <div className="col-lg-5">
                                            <div className="about-me-resume-info ml-40 mb-30">
                                                <h3 className="about-me-resume-title tp-ff-inter">
                                                    {item.title}
                                                </h3>
                                                <span className="about-me-resume-location">
                                                    {item.location}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="col-lg-5">
                                            <div className="about-me-resume-dec ml-50 mb-30">
                                                <p>{item.description}</p>
                                            </div>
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

export default AboutMeResumeTwo;