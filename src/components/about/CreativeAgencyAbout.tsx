import AboutFeatureItem from "./subComponents/AboutFeatureItem";
import AboutIntro from "./subComponents/AboutIntro";

const features = [
    {
        title: "Comfortable 4x4 Mountain Safaris",
        description:
            "Travel safely through high mountain passes in certified, rugged 4x4 Land Cruisers driven by experienced local drivers.",
        image: "/assets/img/about/land-cruiser-safari.webp",
    },
    {
        title: "Authentic Camping & Community Vibes",
        description:
            "Experience starlit evening bonfires, traditional music, and memorable moments shared with friends, families, and fellow adventurers.",
        image: "/assets/img/about/campfire-evening.webp",
    },
];

const CreativeAgencyAbout = () => {
    return (
        <section className="tp-about-area pt-85">
            <div className="container">
                <div className="row align-items-end">
                    <div className="col-xxl-10 col-xl-12">
                        <AboutIntro />
                    </div>
                </div>

                <div className="tp-about-border mt-20 pt-55">
                    <div className="row">
                        <div className="col-lg-4" />
                        <div className="col-lg-8">
                            <div className="tp-about-thumb-wrap ml-75">
                                <div className="row gx-80">
                                    {features.map((item, index) => (
                                        <div className="col-lg-6 col-md-6" key={index}>
                                            <AboutFeatureItem {...item} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CreativeAgencyAbout;
