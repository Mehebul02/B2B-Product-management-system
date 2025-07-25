"use client";

import Image from "next/image";
import { DownloadOutlined } from "@ant-design/icons";
import { Button } from "antd";
import type { StaticImageData } from "next/image";
import image1 from "@/assets/home/image.png";
import { useState } from "react";
import { logo1, logo2, logo3, logo4, logo5 } from "@/assets";
import Container from "../shared/Container";

interface Brand {
  id: number;
  name: string;
  logo: string | StaticImageData;
  availabilityDate: string;
  pdfUrl?: string; // New field for PDF download link
}

const brandsData: Brand[] = [
  { id: 1, name: "ABB", logo: image1, availabilityDate: "Avail. till - 23 April, 2023", pdfUrl: "/path/to/abb-price-list.pdf" },
  { id: 2, name: "AECO", logo: logo3, availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 3, name: "Aventics", logo: logo2, availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 4, name: "AB", logo: logo1, availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 5, name: "Adhintech", logo: logo4, availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 6, name: "Balluff", logo: logo5, availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 7, name: "Bticino", logo: logo1, availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 8, name: "B&R", logo: image1, availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 9, name: "Cargus", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 10, name: "Chint", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 11, name: "CONTRINEX", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 12, name: "CAMOZZI", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 13, name: "DSV", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 14, name: "DHL", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 15, name: "DATALOGIC", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 16, name: "DOLD", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 17, name: "DPD", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 18, name: "Dehn", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 19, name: "DI-SORIC", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023", pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 20, name: "ETI", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023", pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 21, name: "EUCHNER", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023",pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 22, name: "EAO", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023", pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 23, name: "FESTO", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023", pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 24, name: "FoxlineSRL", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" ,pdfUrl: "/path/to/abb-price-list.pdf"  },
  { id: 25, name: "FAN", logo: "/placeholder.svg?height=60&width=120", availabilityDate: "Avail. till - 29 April, 2023" ,pdfUrl: "/path/to/abb-price-list.pdf"  },
];

export default function BrandsPage() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <Container>
      <div className="px-4 py-11 font-roboto">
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
              {/* Hover Tooltip */}
              {hoveredCard === brand.id && (
                <div className="absolute top-[-10px] left-1/2 transform -translate-x-1/2 z-10 bg-white shadow-lg rounded-md p-2 w-[180px] text-center text-sm text-black border">
                  <div className="font-semibold">{brand.name}</div>
                  <div className="text-gray-500 text-xs">{brand.availabilityDate}</div>
                </div>
              )}

              {/* Brand Card */}
              <div className="lg:w-[208px] md:h-[60px] flex flex-col md:flex-row items-center justify-between gap-4">
                {/* Brand Logo */}
                <div className="flex items-center justify-end overflow-hidden rounded">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} Logo`}
                    width={60}
                    height={60}
                    className=""
                  />
                </div>

                {/* Availability and Download Button */}
                <div className="w-full flex flex-col items-center justify-center">
                  <span className="text-xs text-gray-500">
                    {brand.availabilityDate}
                  </span>

                  {/* Only show download if PDF is available */}
                  {brand.pdfUrl && (
                    <a
                      href={brand.pdfUrl}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        type="primary"
                        size="small"
                        icon={<DownloadOutlined />}
                        className="w-[100px] h-[28px] pt-[10px] pb-[10px] pl-[36px] pr-[36px] text-[12px] !bg-gray-900 mt-2 !border-gray-900 !text-white text-xs rounded-md shadow-[#0000001A] font-roboto"
                      >
                        Price List
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}
