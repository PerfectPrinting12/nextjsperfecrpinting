import SmartLink from "@/components/common/SmartLink";
import Image from "next/image";

type BrandLogoProps = {
    logo1Width?: number;
    logo2Width?: number;
    logo1Height?: number;
    logo2Height?: number;
    logo1Src?: string;
    logo2Src?: string;
};

const BrandLogo = ({
    logo1Width = 160,
    logo2Width = 160,
    logo1Height = 48,
    logo2Height = 48,
    logo1Src = "/assets/images/logo/logo.webp",
    logo2Src = "/assets/images/logo/logo.webp",
}: BrandLogoProps) => {
    return (
        <SmartLink href="/">
            <Image
                className="logo-1"
                src={logo1Src}
                alt="Perfect Printing Solution"
                width={logo1Width}
                height={logo1Height}
                style={{ width: "auto", height: "46px", objectFit: "contain" }}
                priority
            />

            <Image
                className="logo-2"
                src={logo2Src}
                alt="Perfect Printing Solution"
                width={logo2Width}
                height={logo2Height}
                style={{ width: "auto", height: "46px", objectFit: "contain" }}
                priority
            />
        </SmartLink>
    );
};

export default BrandLogo;
