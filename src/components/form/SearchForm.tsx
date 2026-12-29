"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import useGlobalContext from "@/hooks/useContext";
import productsData from "@/data/product-data";

type SearchFormValues = {
    query: string;
};

const SearchForm = () => {
    const router = useRouter();
    const { toggleSearch } = useGlobalContext();
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
        reset,
    } = useForm<SearchFormValues>({
        defaultValues: { query: "" },
    });

    const queryText = (watch("query") || "").trim();
    const matches =
        queryText.length >= 2
            ? productsData
                  .filter(
                      (p) =>
                          p.title.toLowerCase().includes(queryText.toLowerCase()) ||
                          p.category.toLowerCase().includes(queryText.toLowerCase()) ||
                          p.description.toLowerCase().includes(queryText.toLowerCase())
                  )
                  .slice(0, 6)
            : [];

    const onSubmit = (data: SearchFormValues) => {
        const q = data.query.trim();
        if (!q) return;
        toggleSearch();
        reset();
        router.push(`/products?q=${encodeURIComponent(q)}`);
    };

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="tp-search-form-input">
                    <input
                        type="text"
                        placeholder="Search boxes, paper bags, stickers, visiting cards..."
                        aria-label="Search printing products"
                        {...register("query", {
                            required: "Please enter a search keyword",
                            minLength: {
                                value: 2,
                                message: "Enter at least 2 characters",
                            },
                        })}
                    />

                    <span className="tp-search-focus-border"></span>

                    <button className="tp-search-form-icon" type="submit" aria-label="Submit search">
                        <i className="fa-sharp fa-regular fa-magnifying-glass"></i>
                    </button>
                </div>

                {errors.query && (
                    <p className="form-error mt-10">{errors.query.message}</p>
                )}
            </form>

            {queryText.length >= 2 && (
                <div
                    className="mt-3 p-3 bg-white rounded-3 shadow-sm border"
                    style={{ maxHeight: "320px", overflowY: "auto" }}
                >
                    {matches.length === 0 ? (
                        <p className="mb-0 text-muted small">
                            No matching products for &ldquo;{queryText}&rdquo;. Press Enter to view all products.
                        </p>
                    ) : (
                        <div className="row g-2">
                            {matches.map((item) => (
                                <div key={item.id} className="col-md-6">
                                    <Link
                                        href={`/product/${item.slug}`}
                                        onClick={() => {
                                            toggleSearch();
                                            reset();
                                        }}
                                        className="d-flex align-items-center gap-3 p-2 rounded-2 text-decoration-none border"
                                        style={{ color: "#0f172a", backgroundColor: "#f8fafc" }}
                                    >
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            width={46}
                                            height={46}
                                            style={{ objectFit: "contain", borderRadius: "6px", background: "#fff" }}
                                        />
                                        <div style={{ minWidth: 0 }}>
                                            <div className="fw-semibold text-truncate" style={{ fontSize: "14px" }}>
                                                {item.title}
                                            </div>
                                            <div className="small text-muted">
                                                {item.category} &bull;{" "}
                                                {item.price > 0 ? `Rs. ${item.price.toLocaleString()}` : "Request Quote"}
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchForm;
