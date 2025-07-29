import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function ShippingAddressesForm({ setShowForm }: { setShowForm: (show: boolean) => void }) {
  return (
    <div className="max-w-2xl mx-auto p-6 bg-gray-50 font-roboto">
      <div className="bg-white rounded-lg p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Shipping Addresses</h1>

        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="country" className="text-sm font-medium text-gray-700">
              Country
            </Label>
            <Input
              id="country"
              defaultValue="United Arab Emirates"
              className="bg-gray-50 border-gray-200 text-gray-600"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="state" className="text-sm font-medium text-gray-700">
              State/Province/Region
            </Label>
            <Input
              id="state"
              defaultValue="New Lane West Yorkshire"
              className="bg-gray-50 border-gray-200 text-gray-600"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="city" className="text-sm font-medium text-gray-700">
              City
            </Label>
            <Input id="city" defaultValue="Bradford" className="bg-gray-50 border-gray-200 text-gray-600" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address1" className="text-sm font-medium text-gray-700">
              Address Line 1
            </Label>
            <Input id="address1" defaultValue="Bradford" className="bg-gray-50 border-gray-200 text-gray-600" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address2" className="text-sm font-medium text-gray-700">
              Address Line 2
            </Label>
            <Input id="address2" defaultValue="Bradford" className="bg-gray-50 border-gray-200 text-gray-600" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="delivery" className="text-sm font-medium text-gray-700">
              Delivery Preference
            </Label>
            <Input id="delivery" defaultValue="Abcdef" className="bg-gray-50 border-gray-200 text-gray-600" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
              Phone Number
            </Label>
            <Input id="phone" defaultValue="6526526266" className="bg-gray-50 border-gray-200 text-gray-600" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="county" className="text-sm font-medium text-gray-700">
              County/State
            </Label>
            <Input id="county" defaultValue="UK" className="bg-gray-50 border-gray-200 text-gray-600" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="postal" className="text-sm font-medium text-gray-700">
              Postal Code
            </Label>
            <Input id="postal" defaultValue="BD48BX" className="bg-gray-50 border-gray-200 text-gray-600" />
          </div>

          <div className="pt-4 flex gap-14">
             <Button onClick={() => setShowForm(false)} variant="outline" className="text-black rounded-lg h-12 px-6 font-medium">
                  Back
                </Button>
            <Button className="bg-gray-800 hover:bg-gray-900 text-white rounded-lg h-12 px-6 font-medium">
              Add Address
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
