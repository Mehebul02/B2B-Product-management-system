import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function PaymentType() {
  return (
    <div className="max-w-7xl  p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h1 className="text-lg font-semibold text-gray-900 mb-6">Set Up Payment Terms</h1>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                Email
              </Label>
              <Input id="email" type="email" defaultValue="Tech@gmail.com" className="bg-gray-50 border-gray-200" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="reference" className="text-sm font-medium text-gray-700">
                Reference ID
              </Label>
              <Input id="reference" defaultValue="PC/RE/IP/15101/2506" className="bg-gray-50 border-gray-200" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="terms" className="text-sm font-medium text-gray-700">
              Payment Terms
            </Label>
            <Textarea
              id="terms"
              placeholder="Write here"
              className="min-h-[120px] bg-gray-50 border-gray-200 resize-none"
            />
          </div>

          <Button className="w-full bg-gray-800 hover:bg-gray-900 text-white">Submit Now</Button>
        </div>
      </div>
    </div>
  )
}
