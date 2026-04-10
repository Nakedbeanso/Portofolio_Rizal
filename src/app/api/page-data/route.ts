import { NextResponse } from "next/server";

const experienceData = [
    {
        icon: "/images/icon/tailwind-icon.svg",
        role: "Research and Development,  PT.Inovindo ",
        location: "WFO - Bandung, Indonesia",
        startYear: "2025",
        endYear: "2025",
        bulletPoints: [
            "Build APIs (Application Programming Interfaces) so the frontend can communicate with the server.",
            "Design and manage databases such as MySQL.",
            "Build CRUD (Create, Read, Update, Delete) operations to manage data effectively.",
        ]
    }
]

const educationData = [
    {
        date: "2023 - 2026",
        title: "Software Engineering",
        subtitle: "SMK Prakarya Internasional - Bandung",
    }
];


const projectOverview = {
    caseStudies: [
        { name: "Wellnest", url: "#" },
        { name: "ScoutHire", url: "#" },
    ],
    sideProjects: [
        { name: "Formless", url: "#" },
        { name: "Gridsnap", comingSoon: true },
        { name: "OrbitPay Mobile App", comingSoon: true },
        { name: "Siteflow Page Builder", comingSoon: true },
    ]
};


export const GET = async () => {
    return NextResponse.json({
        experienceData,
        educationData,
    });
};