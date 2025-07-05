"use client";

import Image from "next/image";
import { DownloadOutlined } from "@ant-design/icons";
import { Button } from "antd";
import type { StaticImageData } from "next/image";
import image1 from "@/assets/home/image.png";
import { useState } from "react";

interface Brand {
  id: number;
  name: string;
  logo: string | StaticImageData;
  availabilityDate: string;
}

const brandsData: Brand[] = [
  { id: 1, name: "ABB", logo: image1, availabilityDate: "Avail. till - 23 April, 2023" },
  { id: 2, name: "AECO", logo: image1, availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 3, name: "Aventics", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 4, name: "AB", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 5, name: "Adhintech", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 6, name: "Balluff", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 7, name: "Bticino", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 8, name: "B&R", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 9, name: "Cargus", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 10, name: "Chint", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 11, name: "CONTRINEX", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 12, name: "CAMOZZI", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 13, name: "DSV", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 14, name: "DHL", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 15, name: "DATALOGIC", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 16, name: "DOLD", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 17, name: "DPD", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 18, name: "Dehn", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 19, name: "DI-SORIC", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 20, name: "ETI", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 21, name: "EUCHNER", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 22, name: "EAO", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 23, name: "FESTO", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 24, name: "FoxlineSRL", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
  { id: 25, name: "FAN", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" },
];

export default function BrandsPage() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <div className=" px-4 py-11 font-roboto">
      <div className="">
        {/* Header */}
        <div className="text-center mb-6 font-roboto">
          <h1 className="text-[32px] font-bold text-[#383538]">
            Our <span className="text-[#BA3437]">Brands</span>
          </h1>
        </div>

        {/* Brand Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-6">
          {brandsData.map((brand) => (
            <div
              key={brand.id}
              className="relative bg-white rounded-xl shadow-md p-4 overflow-hidden flex flex-col justify-between border border-[#A9A9A9]"
              onMouseEnter={() => setHoveredCard(brand.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Hover Modal */}
              {hoveredCard === brand.id && (
                <div className="absolute top-[-10px] left-1/2 transform -translate-x-1/2 z-10 bg-white shadow-lg rounded-md p-2 w-[180px] text-center text-sm text-black border">
                  <div className="font-semibold">{brand.name}</div>
                  <div className="text-gray-500 text-xs">
                     {brand.availabilityDate}
                  </div>
                </div>
              )}

              {/* Card content */}
              <div className="flex items-center gap-4">
                {/* Brand Logo */}
                <div className="w-[80px] h-[60px] flex items-center justify-center overflow-hidden  rounded">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} Logo`}
                    width={60}
                    height={40}
                    className="object-contain max-w-full max-h-full"
                  />
                </div>

                {/* Availability and Button */}
                <div className="flex flex-col justify-center flex-1">
                  <span className="text-xs text-gray-500 mb-1">
                    {brand.availabilityDate}
                  </span>
                  <Button
                    type="primary"
                    size="small"
                    icon={<DownloadOutlined />}
                    className="!bg-gray-900 !border-gray-900 !text-white text-xs px-3 py-0.5 rounded-md h-7 w-fit mt-2 shadow-[#0000001A] font-roboto"
                  >
                    Price List
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
