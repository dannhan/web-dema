"use client";

import { LucideIcon } from "lucide-react";
import { ComponentType, SVGProps } from "react";

// custom icons
export * from "./copy";
export * from "./crown-small";
export * from "./dub-analytics";
export * from "./dub-api";
export * from "./dub-crafted-shield";
export * from "./dub-links";
export * from "./dub-partners";
export * from "./expanding-arrow";
export * from "./magic";
export * from "./markdown-icon";
export * from "./matrix-lines";
export * from "./photo";
export * from "./sort-order";
export * from "./success";
export * from "./tick";

// loaders
export * from "./loading-circle";
export * from "./loading-dots";
export * from "./loading-spinner";

// brand logos
export * from "./facebook";
export * from "./github";
export * from "./google";
export * from "./instagram";
export * from "./linkedin";
export * from "./prisma";
export * from "./product-hunt";
export * from "./raycast";
export * from "./slack";
export * from "./tiktok";
export * from "./tinybird";
export * from "./twitter";
export * from "./unsplash";
export * from "./youtube";

// Card types
export * from "./card-amex";
export * from "./card-discover";
export * from "./card-mastercard";
export * from "./card-visa";

// SDKs
export * from "./go";
export * from "./php";
export * from "./python";
export * from "./ruby";
export * from "./typescript";

export * from "./others";

export type Icon = LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;
