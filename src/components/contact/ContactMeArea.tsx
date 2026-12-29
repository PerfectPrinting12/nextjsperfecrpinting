import ContactMeForm from "../form/ContactMeForm";
import Link from "next/link";

interface ContactMeAreaProps {
    title?: string;
    breadcrumb?: string;
    inquiryType?: "contact" | "bulk-order";
}

const ContactMeArea = ({
    title = "Contact Us for Your Next Printing Project.",
    breadcrumb = "Contact",
    inquiryType = "contact",
}: ContactMeAreaProps) => {
    return (
        <div className="tp-contact-me-area tp-pd-2-ptb pt-175 pb-100">
            <div className="container">
                <div className="row">
                    <div className="col-xl-6">
                        <div className="tp-contact-me-title-wrap mb-30">
                            <h1
                                className="tp-section-title tp-ff-sequel-semi-bold fs-72 tp_fade_anim mb-20"
                                data-delay=".3"
                            >
                                {title}
                            </h1>
                            <p className="mb-20" style={{ color: "#64748b", maxWidth: "460px" }}>
                                Shop 16, Sunny Plaza, Hasrat Mohani Rd, New Chali, Karachi &bull; 11:00 AM &ndash; 7:00 PM &bull; +92 307 2920710 &bull; info@perfectprintingsolution.com
                            </p>
                            <div className="tp-pd-2-categories tp_fade_anim" data-delay=".5">
                                <span>
                                    <Link href="/">Home</Link>
                                </span>{" "}
                                <span>{breadcrumb}</span>
                            </div>
                        </div>
                    </div>

                    <div className="col-xl-6">
                        <div className="tp-contact-me-form mb-30">
                            <ContactMeForm inquiryType={inquiryType} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactMeArea;
