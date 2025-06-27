"use client"

import { Row, Col, Typography } from "antd"
import Container from "../Container"
import Image from "next/image"
import logo from "../../../assets/logo/MM Engineering Services logo EDIT 1.png" // Update with your actual logo path
import visaIcon from "../../../assets/logo/Frame 1171276790.png"
import mastercardIcon from "../../../assets/logo/Frame 1171276791.png"
import paypalIcon from "../../../assets/logo/Frame 1171276793.png"
import dhlIcon from "../../../assets/logo/Frame 1171276798.png"
import upsIcon from "../../../assets/logo/Frame 1171276799.png"
import tntIcon from "../../../assets/logo/Frame 1171276800.png"
import fedexIcon from "../../../assets/logo/Frame 1171276801.png"
import dpdIcon from "../../../assets/logo/Frame 1171276802.png"
import glsIcon from "../../../assets/logo/Frame 1171276803.png"
import postIcon from "../../../assets/logo/Frame 1171276804.png"

const { Title, Text, Link } = Typography

export default function Footer() {
  return (
    <div className="bg-[#383538]"> {/* Full width background */}
      <Container>
        <footer className="text-white py-12 px-6">
          <div className="max-w-7xl mx-auto">
            <Row gutter={[32, 32]}>
              {/* Logo and Description Section */}
              <Col xs={24} md={24} lg={8} xl={8}>
                <div className="space-y-6">
                  {/* Logo */}
                  <div className="bg-white rounded-lg px-4 py-3 inline-block">
                    <Image 
                      src={logo}
                      alt="MM Logo"
                      width={120} // Adjust as needed
                      height={40} // Adjust as needed
                      className="object-contain"
                    />
                  </div>

                  {/* Description paragraphs */}
                  <div className="space-y-4">
                    <Text className="text-white block leading-relaxed">
                      Morem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac
                      ali...
                    </Text>

                    <Text className="text-white block leading-relaxed">Morem ipsum dolor sit amet, consectetur elit.</Text>
                  </div>
                </div>
              </Col>

            {/* Contact Section */}
<Col xs={24} sm={8} md={8} lg={5} xl={5}>
  <div className="space-y-4">
    <Title level={4} style={{ color: 'white' }} className="mb-4">
      Contact
    </Title>

    <div className="space-y-3">
      <div>
        <Text style={{ color: 'white' }} className="block font-medium">Address:</Text>
        <Text style={{ color: 'white' }} className="block text-sm leading-relaxed">
          Foxline SRL RO36978681
          <br />
          J40/3392/2024
          <br />
          Sibiu 550321 Str. Stefan
          <br />
          Cel Mare 154 paul dordea
        </Text>
      </div>

      <div>
        <Text style={{ color: 'white' }} className="block font-medium">Email:</Text>
        <Link href="mailto:paul.dordea@foxline.ro" style={{ color: 'white' }} className="text-sm">
          paul.dordea@foxline.ro
        </Link>
      </div>

      <div>
        <Text style={{ color: 'white' }} className="block font-medium">Contact:</Text>
        <Text style={{ color: 'white' }} className="block text-sm">0748 067 477</Text>
        <Text style={{ color: 'white' }} className="block text-sm">0748 067 477</Text>
      </div>
    </div>
  </div>
</Col>

{/* Internal Links Section */}
<Col xs={24} sm={8} md={8} lg={5} xl={5}>
  <div className="space-y-4">
    <Title level={4} style={{ color: 'white' }} className="mb-4">
      Internal Links
    </Title>

    <div className="space-y-3">
      <Link href="#" style={{ color: 'white' }} className="block text-sm hover:text-gray-300">
        My Profile
      </Link>
      <Link href="#" style={{ color: 'white' }} className="block text-sm hover:text-gray-300">
        Offers
      </Link>
      <Link href="#" style={{ color: 'white' }} className="block text-sm hover:text-gray-300">
        Orders
      </Link>
      <Link href="#" style={{ color: 'white' }} className="block text-sm hover:text-gray-300">
        My Invoice
      </Link>
    </div>
  </div>
</Col>

              {/* Payment & Transport Section */}
              <Col xs={24} sm={8} md={8} lg={6} xl={6}>
                <div className="space-y-6">
                  {/* Payment Types */}
                  <div>
                    <Title level={4} style={{ color: 'white' }} className="mb-4">
                      Payment Type
                    </Title>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-white rounded p-2 flex items-center justify-center">
                        <Image src={visaIcon} alt="VISA" width={40} height={25} />
                      </div>
                      <div className="bg-white rounded p-2 flex items-center justify-center">
                        <Image src={mastercardIcon} alt="Mastercard" width={40} height={25} />
                      </div>
                      <div className="bg-white rounded p-2 flex items-center justify-center">
                        <Image src={paypalIcon} alt="PayPal" width={40} height={25} />
                      </div>
                      <div className="bg-white rounded p-2 flex items-center justify-center">
                        <Image src={visaIcon} alt="VISA" width={40} height={25} />
                      </div>
                      <div className="bg-white rounded p-2 flex items-center justify-center">
                        <Image src={mastercardIcon} alt="Mastercard" width={40} height={25} />
                      </div>
                    </div>
                  </div>

                  {/* Transport Options */}
                  <div>
                    <Title level={4} style={{ color: 'white' }} className="mb-4">
                      Transport Options
                    </Title>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-white rounded p-2 flex items-center justify-center">
                        <Image src={dhlIcon} alt="DHL" width={40} height={25} />
                      </div>
                      <div className="bg-white rounded p-2 flex items-center justify-center">
                        <Image src={upsIcon} alt="UPS" width={40} height={25} />
                      </div>
                      <div className="bg-white rounded p-2 flex items-center justify-center">
                        <Image src={tntIcon} alt="TNT" width={40} height={25} />
                      </div>
                      <div className="bg-white rounded p-2 flex items-center justify-center">
                        <Image src={fedexIcon} alt="FedEx" width={40} height={25} />
                      </div>
                      <div className="bg-white rounded p-2 flex items-center justify-center">
                        <Image src={dpdIcon} alt="DPD" width={40} height={25} />
                      </div>
                      <div className="bg-white rounded p-2 flex items-center justify-center">
                        <Image src={glsIcon} alt="GLS" width={40} height={25} />
                      </div>
                      <div className="bg-white rounded p-2 flex items-center justify-center">
                        <Image src={postIcon} alt="POST" width={40} height={25} />
                      </div>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </footer>
      </Container>
    </div>
  )
}