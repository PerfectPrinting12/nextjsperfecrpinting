import { ProductDt } from "@/types/product-dt";

const ProductAdditionalInfo = ({ product }: { product?: ProductDt }) => {
    const additionalInfo = [
        { label: "Manufacturer", value: "Perfect Printing Solution (New Chali, Karachi)" },
        { label: "Product Name", value: product?.title || "Custom Printed Product" },
        { label: "Category", value: product?.category || "Commercial Printing" },
        { label: "SKU", value: product?.sku || "PPS-CUSTOM" },
        { label: "Printing Technology", value: "Heidelberg 5-Color Offset & Precision Digital" },
        { label: "Finishing Options", value: "Matte / Gloss / Soft-Touch Lamination, Gold/Silver Foil, Spot UV, Embossing" },
        { label: "Standard Turnaround", value: "3 to 5 Business Days (Express 48h Rush Available)" },
        { label: "Minimum Order (MOQ)", value: "100 – 250 Units (Bulk Wholesale Tiers Available)" },
        { label: "Artwork Formats", value: "PDF, AI, EPS, CorelDraw (Curves), High-Res TIFF / PNG" },
        { label: "Color Accuracy", value: "CMYK & Calibrated Pantone (PMS) Matching" },
        { label: "Mockup & Proofing", value: "Free 3D Digital Mockup & Dieline Before Production" },
        { label: "Delivery Coverage", value: "Same-Day Karachi Dispatch & Nationwide Pakistan Cargo" },
    ];

    return (
        <table>
            <tbody>
                {additionalInfo.map((item, index) => (
                    <tr key={index}>
                        <td>{item.label}</td>
                        <td>{item.value}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};

export default ProductAdditionalInfo;
