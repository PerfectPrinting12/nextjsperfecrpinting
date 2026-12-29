import Link from "next/link";
import { portfolioDT } from "@/types/portfolio-dt";
import Image from "next/image";

const ModernAPorfolioSingleCard = ({ item, spacingCls = "", href }: { item: portfolioDT, spacingCls?: string, href?: string }) => {
    const targetHref = href || `/portfolio-details/${item.id}`;
    return (
        <div className={`mp-portfolio-item ${spacingCls}`}>
            <Link
                href={targetHref}
                className="mp-portfolio-thumb mb-25 d-flex align-items-center justify-content-center"
                style={{ backgroundColor: "#f8fafc", borderRadius: "12px", height: "280px", overflow: "hidden" }}
            >
                <Image
                    width={408}
                    height={280}
                    className="w-100 h-100"
                    src={item.image}
                    alt={item.title}
                    style={{ objectFit: "contain", padding: "12px" }}
                />
            </Link>
            <div className="mp-portfolio-content d-block">
                <h3
                    className="mp-portfolio-title tp-ff-sequel-semi-bold text-uppercase mb-1"
                    style={{ fontSize: "clamp(15px, 1.15vw, 18px)", lineHeight: 1.35, wordBreak: "break-word" }}
                >
                    <Link href={targetHref}>{item.title}</Link>
                </h3>
                <span className="mp-portfolio-tag text-uppercase d-block" style={{ fontSize: "12px", lineHeight: 1.4 }}>
                    {item.subtitle}
                </span>
            </div>
        </div>
    );
};

export default ModernAPorfolioSingleCard;