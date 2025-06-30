"use client"

import ProfileSection from "./ProfileSection"
import SecuritySection from "./SecuritySection"


export default function MyDataTab() {
  return (
    <div className=" space-y-8">
      <ProfileSection />
      <SecuritySection />
    </div>
  )
}
