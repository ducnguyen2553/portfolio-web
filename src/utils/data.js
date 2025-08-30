import {
    FaReact,
    FaHtml5,
    FaCss3,
    FaNodeJs,
    FaFacebook,
    FaInstagram,
    FaLinkedin,
} from "react-icons/fa";

import { BiLogoJavascript } from "react-icons/bi";

import { SiExpress, SiMongodb, SiMysql, SiWebpack } from "react-icons/si";

import {
    VscVscode,
    VscCommentUnresolved,
    VscTerminalPowershell,
} from "react-icons/vsc";

import { FaGitAlt, FaTwitter, FaDribbble } from "react-icons/fa6";
import { MdGroups3 } from "react-icons/md";

import  PROJECT_PIC1  from "../assets/images/notes-app.png"
import  PROJECT_PIC2  from "../assets/images/portfolio.png"
import  PROJECT_PIC3  from "../assets/images/job-portal.png"



export const MENU_LINKS = [
    { id: "01", label: "Home", offset: -100, to: "hero" },
    { id: "02", label: "Skills", offset: -80, to: "skills" },
    { id: "03", label: "About Me", offset: -80, to: "about" },
    { id: "04", label: "Projects", offset: -80, to: "projects" },
    { id: "05", label: "Contact", offset: -80, to: "contact" },
];

export const STATS = [
    { id: "01", count: "10", label: "Years of \nExperience" },
    { id: "02", count: "12", label: "Certifications \nEarned" },
    { id: "03", count: "43", label: "Projects \nCompleted" },
    { id: "04", count: "37+", label: "Happly \nClients" },
];

export const SKILL_TABS = [
    { id: "01", label: "All", value: "all" },
    { id: "02", label: "Frontend", value: "frontend" },
    { id: "03", label: "Backend", value: "backend" },
    { id: "04", label: "Tools", value: "tools" },
    { id: "05", label: "Skills", value: "soft-skills" },
];

export const SKILLS = [
    {
        id: "01",
        icon: FaReact,
        skill: "React JS",
        progress: 90,
        type: "frontend",
        description:
            "Thành thạo trong việc xây dựng các ứng dụng web động, hiệu suất cao và dễ mở rộng bằng React cùng với hooks hiện đại.",
    },
    {
        id: "02",
        icon: FaHtml5,
        skill: "HTML",
        progress: 80,
        type: "frontend",
        description:
            "Có kinh nghiệm viết HTML semantic và thân thiện với SEO để xây dựng cấu trúc ứng dụng web rõ ràng.",
    },
    {
        id: "03",
        icon: FaCss3,
        skill: "CSS",
        progress: 75,
        type: "frontend",
        description:
            "Thành thạo trong việc thiết kế giao diện web responsive với CSS, Flexbox, Grid và các preprocessor.",
    },
    {
        id: "04",
        icon: BiLogoJavascript,
        skill: "JavaScript",
        progress: 88,
        type: "frontend",
        description:
            "Sử dụng thành thạo ES6+ để phát triển các tính năng tương tác và tối ưu hiệu suất web.",
    },
    {
        id: "05",
        icon: FaNodeJs,
        skill: "Node.js",
        progress: 92,
        type: "backend",
        description:
            "Có kinh nghiệm xây dựng backend và API RESTful linh hoạt, dễ mở rộng bằng Node.js.",
    },
    {
        id: "06",
        icon: SiExpress,
        skill: "Express.js",
        progress: 85,
        type: "backend",
        description:
            "Hiểu rõ cách xây dựng server nhanh chóng, bảo mật và tối ưu bằng Express.js.",
    },
    {
        id: "07",
        icon: SiMongodb,
        skill: "MongoDB",
        progress: 80,
        type: "backend",
        description:
            "Kinh nghiệm làm việc với cơ sở dữ liệu NoSQL MongoDB để quản lý và xử lý dữ liệu hiệu quả.",
    },
    {
        id: "08",
        icon: SiMysql,
        skill: "MySQL",
        progress: 70,
        type: "backend",
        description:
            "Hiểu biết về thiết kế cơ sở dữ liệu quan hệ, viết truy vấn và tối ưu hiệu suất trong MySQL.",
    },
    {
        id: "09",
        icon: SiWebpack,
        skill: "Webpack",
        progress: 65,
        type: "tools",
        description:
            "Sử dụng Webpack để đóng gói, tối ưu và cải thiện hiệu suất ứng dụng web.",
    },
    {
        id: "10",
        icon: FaGitAlt,
        skill: "Git",
        progress: 85,
        type: "tools",
        description:
            "Thành thạo quản lý mã nguồn, branching và cộng tác nhóm với Git/GitHub.",
    },
    {
        id: "11",
        icon: VscVscode,
        skill: "VS Code",
        progress: 95,
        type: "tools",
        description:
            "Sử dụng VS Code hiệu quả cùng với nhiều extension hỗ trợ phát triển nhanh chóng.",
    },
    {
        id: "12",
        icon: VscTerminalPowershell,
        skill: "PowerShell / Terminal",
        progress: 75,
        type: "tools",
        description:
            "Làm việc tốt với dòng lệnh và PowerShell để tự động hóa, script và quản lý hệ thống.",
    },
];



export const ABOUT_ME = {
    content: "I'm a passionate Frontend Developer with a strong foundation in building modern, responsive, and user-friendly web applications. I enjoy turning complex problems into simple, elegant solutions through clean code and thoughtful design. With experience in React, Node.js, and modern web technologies, my focus is on creating seamless user experiences while constantly learning and improving my skills.",
    socialLinks: [
        { id: "01", label: "Facebook", icon: FaFacebook, link: "#" },
        { id: "02", label: "Instagram", icon: FaInstagram, link: "#" },
        { id: "03", label: "Twitter", icon: FaTwitter, link: "#" },
        { id: "04", label: "LinkedIn", icon: FaLinkedin, link: "#" },
        { id: "05", label: "Dribbble", icon: FaDribbble, link: "#" },
    ],
    email: "alex.doe@timetoprogram.com",
    phone: "+1 (123) 456-7890",
    website: "https://timetoprogram.com",
};


export const PROJECTS = [
    {
        id: 1,
        title: "Full Stack Notes App using MERN | MongoDB, Express, React JS, Node JS",
        image: PROJECT_PIC1,
        tags: ["React", "Express.js", "MongoDB", "Node.js"],
    },
    {
        id: 2,
        title: "Responsive Portfolio Website Using React JS | Portfolio Website in React",
        image: PROJECT_PIC2,
        tags: ["React","Tailwind", "HTML", "CSS"],
    },
    {
        id: 3,
        title: "Build a Full-Stack MERN Job Portal | React, Node.js, MongoDB, Express",
        image: PROJECT_PIC3,
        tags: ["React", "Express.js", "MongoDB", "Node.js"],
    },
    {
        id: 4,
        title: "Build a Full-Stack MERN Job Portal | React, Node.js, MongoDB, Express 2",
        image: PROJECT_PIC3,
        tags: ["React", "Express.js", "MongoDB", "Node.js"],
    },
    {
        id: 5,
        title: "Build a Full-Stack MERN Job Portal | React, Node.js, MongoDB, Express 3",
        image: PROJECT_PIC3,
        tags: ["React", "Express.js", "MongoDB", "Node.js"],
    },
    {
        id: 6,
        title: "Build a Full-Stack MERN Job Portal | React, Node.js, MongoDB, Express 4",
        image: PROJECT_PIC3,
        tags: ["React", "Express.js", "MongoDB", "Node.js"],
    },

];