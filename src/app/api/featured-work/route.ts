import { NextResponse } from "next/server";

const featureWork = [
    {
        title: "Website Pemesanan Makanan",
        description: "A food ordering website that allows users to browse menus, place orders, and make payments online.",
        roles: ["Backend Development", "Database Management"],
        image: "/images/feature-work/feature-img-0.png"
    }
]

export const GET = async () => {
    return NextResponse.json({
        featureWork
    });
};