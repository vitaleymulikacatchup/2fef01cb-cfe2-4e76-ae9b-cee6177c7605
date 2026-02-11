"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCatalog from "@/components/ecommerce/productCatalog/ProductCatalog";
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { useProductCatalog } from "@/hooks/useProductCatalog";
import { useState } from "react";

export default function ShopPage() {
    const [cartOpen, setCartOpen] = useState(false);
    const {
        products,
        isLoading,
        search,
        setSearch,
        filters,
    } = useProductCatalog({ basePath: "/shop" });

    if (isLoading) {
        return (
            <ThemeProvider
                defaultButtonVariant="expand-hover"
                defaultTextAnimation="entrance-slide"
                borderRadius="sharp"
                contentWidth="mediumLarge"
                sizing="largeSizeMediumTitles"
                background="circleGradient"
                cardStyle="glass-elevated"
                primaryButtonStyle="inset-glow"
                secondaryButtonStyle="radial-glow"
                headingFontWeight="semibold"
            >
                <ReactLenis root>
                    <div id="navbar" data-section="navbar">
                        <NavbarStyleCentered
                            brandName="Kit"
                            navItems={[
                                {"name":"Home","id":"/"},
                                {"name":"Shop","id":"products"},
                                {"name":"About","id":"about"},
                                {"name":"Collections","id":"collections"},
                                {"name":"Testimonials","id":"testimonials"},
                                {"name":"Contact","id":"contact"}
                            ]}
                            button={{ text: "Cart", onClick: () => setCartOpen(true) }}
                        />
                    </div>
                    <main className="min-h-screen flex items-center justify-center pt-20">
                        <p className="text-foreground">Loading products...</p>
                    </main>
                    <div id="footer" data-section="footer">
                        <FooterBaseCard
                            logoText="Kit"
                            columns={[
                                {"title":"Shop","items":[{"label":"New Arrivals","href":"#products"},{"label":"Collections","href":"#collections"},{"label":"Sale","href":"#products"},{"label":"All Products","href":"#products"}]},
                                {"title":"Company","items":[{"label":"About Us","href":"#about"},{"label":"Contact","href":"#contact"},{"label":"Careers","href":"#"},{"label":"Press","href":"#"}]},
                                {"title":"Support","items":[{"label":"Help Center","href":"#"},{"label":"Shipping Info","href":"#"},{"label":"Returns","href":"#"},{"label":"Size Guide","href":"#"}]},
                                {"title":"Follow","items":[{"label":"Instagram","href":"https://instagram.com"},{"label":"Twitter","href":"https://twitter.com"},{"label":"Facebook","href":"https://facebook.com"},{"label":"Pinterest","href":"https://pinterest.com"}]}
                            ]}
                            copyrightText="© 2025 Kit Clothing Store. All rights reserved."
                        />
                    </div>
                </ReactLenis>
            </ThemeProvider>
        );
    }

    return (
        <ThemeProvider
            defaultButtonVariant="expand-hover"
            defaultTextAnimation="entrance-slide"
            borderRadius="sharp"
            contentWidth="mediumLarge"
            sizing="largeSizeMediumTitles"
            background="circleGradient"
            cardStyle="glass-elevated"
            primaryButtonStyle="inset-glow"
            secondaryButtonStyle="radial-glow"
            headingFontWeight="semibold"
        >
            <ReactLenis root>
                <div id="navbar" data-section="navbar">
                    <NavbarStyleCentered
                        brandName="Kit"
                        navItems={[
                            {"name":"Home","id":"/"},
                            {"name":"Shop","id":"products"},
                            {"name":"About","id":"about"},
                            {"name":"Collections","id":"collections"},
                            {"name":"Testimonials","id":"testimonials"},
                            {"name":"Contact","id":"contact"}
                        ]}
                        button={{ text: "Cart", onClick: () => setCartOpen(true) }}
                    />
                </div>
                <div id="productCatalog" data-section="productCatalog">
                    <ProductCatalog
                        layout="page"
                        products={products}
                        searchValue={search}
                        onSearchChange={setSearch}
                        searchPlaceholder="Search products..."
                        filters={filters}
                        emptyMessage="No products found"
                    />
                </div>
                <div id="footer" data-section="footer">
                    <FooterBaseCard
                        logoText="Kit"
                        columns={[
                            {"title":"Shop","items":[{"label":"New Arrivals","href":"#products"},{"label":"Collections","href":"#collections"},{"label":"Sale","href":"#products"},{"label":"All Products","href":"#products"}]},
                            {"title":"Company","items":[{"label":"About Us","href":"#about"},{"label":"Contact","href":"#contact"},{"label":"Careers","href":"#"},{"label":"Press","href":"#"}]},
                            {"title":"Support","items":[{"label":"Help Center","href":"#"},{"label":"Shipping Info","href":"#"},{"label":"Returns","href":"#"},{"label":"Size Guide","href":"#"}]},
                            {"title":"Follow","items":[{"label":"Instagram","href":"https://instagram.com"},{"label":"Twitter","href":"https://twitter.com"},{"label":"Facebook","href":"https://facebook.com"},{"label":"Pinterest","href":"https://pinterest.com"}]}
                        ]}
                        copyrightText="© 2025 Kit Clothing Store. All rights reserved."
                    />
                </div>
            </ReactLenis>
        </ThemeProvider>
    );
}