"use client"

import type React from "react"
import { Modal, Button, Checkbox } from "antd"
import { useState } from "react"

interface LegalAgreementModalProps {
  visible: boolean
  onCancel: () => void
  onCreateAccount: () => void
}

const LegalAgreementModal: React.FC<LegalAgreementModalProps> = ({ visible, onCancel, onCreateAccount }) => {
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [ndaAccepted, setNdaAccepted] = useState(false)

  const handleCreateAccount = () => {
    if (termsAccepted && ndaAccepted) {
      onCreateAccount()
    }
  }

  const isButtonEnabled = termsAccepted && ndaAccepted

  return (
    <Modal
      title={<div className="text-center text-lg font-semibold text-gray-900 pb-2">Legal Agreement</div>}
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={600}
      centered
      className="legal-agreement-modal"
      styles={{
        header: {
          borderBottom: "none",
          paddingBottom: 0,
        },
        body: {
          paddingTop: 0,
        },
      }}
    >
      <div className="space-y-6">
        {/* Legal Text Content */}
        <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
          <p>
            Norem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestae, dictum est a, mattis
            tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin luctus, ut interdum tellus elit
            sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora
            torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus quis egestas, ac
            scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel
            bibendum lorem. Morbi convallis convallis diam at amet lacinia. Aliquam in elementum tellus.
          </p>

          <p>
            Curabitur tempor quis eros tempus lacinia. Nam bibendum pellentesque quam a convallis. Sed ut vulputate
            nisl. Integer in felis sed leo vestibulum venenatis. Suspendisse quis eros quis. Aenean feugiat ex eu
            vestibulum vestibulum. Morbi a eleifend magna. Nam metus lacus, p
          </p>
        </div>

        {/* Checkboxes */}
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <Checkbox checked={termsAccepted} onChange={(e) => setTermsAccepted(e.target.checked)} className="mt-0.5" />
            <span className="text-sm text-gray-700">
              I have read and agree to the Terms & Conditions with{" "}
              <a href="#" className="text-blue-600 hover:text-blue-800 underline">
                Link to T & Cs
              </a>
            </span>
          </div>

          <div className="flex items-start space-x-3">
            <Checkbox checked={ndaAccepted} onChange={(e) => setNdaAccepted(e.target.checked)} className="mt-0.5" />
            <span className="text-sm text-gray-700">
              I acknowledge and agree to the Non-Disclosure Agreement (NDA) -{" "}
              <a href="#" className="text-blue-600 hover:text-blue-800 underline">
                Link to NDA
              </a>
            </span>
          </div>
        </div>

        {/* Create Account Button */}
        <div className="pt-4">
          <Button
            type="primary"
            size="large"
            block
            onClick={handleCreateAccount}
            disabled={!isButtonEnabled}
            className={`h-12 text-base font-medium rounded-lg ${
              isButtonEnabled
                ? "bg-yellow-400 hover:bg-yellow-500 border-yellow-400 hover:border-yellow-500 text-gray-900"
                : "bg-gray-300 border-gray-300 text-gray-500 cursor-not-allowed"
            }`}
            style={{
              backgroundColor: isButtonEnabled ? "#facc15" : "#d1d5db",
              borderColor: isButtonEnabled ? "#facc15" : "#d1d5db",
              color: isButtonEnabled ? "#111827" : "#6b7280",
            }}
          >
            Create Account
          </Button>
        </div>
      </div>
    </Modal>
  )
}

export default LegalAgreementModal
