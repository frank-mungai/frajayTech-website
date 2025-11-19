import React from "react";
import { motion } from "framer-motion";

import {
  IoCloudOutline,
  IoShieldCheckmarkOutline,
  IoLaptopOutline,
  IoSettingsOutline,
} from "react-icons/io5";
import { FaNetworkWired, FaDatabase, FaCode } from "react-icons/fa";
import { MdWeb, MdSupportAgent } from "react-icons/md";

const servicesData = [
  {
    id: 1,
    icon: <MdSupportAgent className="text-4xl text-primary" />,
    title: "Managed IT Services",
    description:
      "24/7 monitoring, support, and maintenance for your IT infrastructure.",
    delay: 0.3,
  },
  {
    id: 2,
    icon: <IoCloudOutline className="text-4xl text-primary" />,
    title: "Cloud Services",
    description:
      "Cloud migration, deployment, and cost optimization for AWS, Azure, or Google Cloud.",
    delay: 0.6,
  },
  {
    id: 3,
    icon: <IoShieldCheckmarkOutline className="text-4xl text-primary" />,
    title: "Cybersecurity",
    description:
      "Security audits, firewall setup, vulnerability testing, and compliance management.",
    delay: 0.9,
  },
  {
    id: 4,
    icon: <FaCode className="text-4xl text-primary" />,
    title: "Software Development",
    description:
      "Custom web and mobile applications, APIs, and enterprise software solutions.",
    delay: 1.2,
  },
  {
    id: 5,
    icon: <MdWeb className="text-4xl text-primary" />,
    title: "Web Development",
    description:
      "Responsive websites, e-commerce solutions, SEO optimization, and maintenance.",
    delay: 1.5,
  },
  {
    id: 6,
    icon: <FaNetworkWired className="text-4xl text-primary" />,
    title: "Networking Solutions",
    description:
      "LAN/WAN setup, routers, switches, and secure office Wi-Fi deployment.",
    delay: 1.8,
  },
  {
    id: 7,
    icon: <FaDatabase className="text-4xl text-primary" />,
    title: "Data Backup & Recovery",
    description:
      "Automated backups, disaster recovery planning, and secure data restoration.",
    delay: 2.1,
  },
  {
    id: 8,
    icon: <IoSettingsOutline className="text-4xl text-primary" />,
    title: "IT Consulting",
    description:
      "Digital transformation, IT strategy, and performance optimization consulting.",
    delay: 2.4,
  },
];

function Services() {
  return (
    <div className="container py-24">
      {/* Section Title */}
      <div className="mb-12 max-w-xl ml-10">
        <h1 className="text-3xl md:text-4xl font-bold font-playfair">
          What We Offer You
        </h1>
        <p className="text-gray-500 mt-2">
          “Delivering innovative IT solutions with secure digital environments”
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {servicesData.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: item.delay }}
            viewport={{ once: true }}
            className="bg-[#fbfbfb] space-y-4 p-6 rounded-xl shadow-sm 
                       hover:shadow-[0_0_22px_0_rgba(0,0,0,0.15)] hover:bg-white 
                       duration-300 cursor-pointer"
          >
            <div>{item.icon}</div>
            <p className="text-2xl font-semibold">{item.title}</p>
            <p className="text-gray-500">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Services;
