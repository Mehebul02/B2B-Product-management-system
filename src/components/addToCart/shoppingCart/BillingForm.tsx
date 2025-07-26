import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function BillingForm({ setShowForm }: { setShowForm: (show: boolean) => void }) {
  return (
    <div className=" flex items-center justify-center p-4 font-roboto">
      <Card className="w-full lg:max-w-7xl">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-3xl font-bold text-gray-900">Billing Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center mb-8">
            <h2 className="text-xl font-semibold text-gray-800">Billing Details</h2>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="contact" className="text-sm font-medium text-gray-700">
                Accounts Payable Contact
              </Label>
              <Input
                id="contact"
                placeholder="Accounts Payable Contact"
                className="bg-gray-100 border-gray-200 rounded-lg h-12 px-4 placeholder:text-gray-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="tsdgfysqdfk055@gmail.com"
                className="bg-gray-100 border-gray-200 rounded-lg h-12 px-4 placeholder:text-gray-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                Phone Number
              </Label>
              <Input
                id="phone"
                placeholder="2656634665"
                className="bg-gray-100 border-gray-200 rounded-lg h-12 px-4 placeholder:text-gray-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="terms" className="text-sm font-medium text-gray-700">
                Payment Terms
              </Label>
              <Input
                id="terms"
                placeholder="6555556365265"
                className="bg-gray-100 border-gray-200 rounded-lg h-12 px-4 placeholder:text-gray-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="credit" className="text-sm font-medium text-gray-700">
                Credit Limit
              </Label>
              <Input
                id="credit"
                placeholder="$52656"
                className="bg-gray-100 border-gray-200 rounded-lg h-12 px-4 placeholder:text-gray-500"
              />
            </div>
          </div>

          <div className="pt-4 flex gap-14">
             <Button onClick={() => setShowForm(false)} variant="outline" className="text-black rounded-lg h-12 px-6 font-medium">
                  Back
                </Button>
            <Button className="bg-gray-800 hover:bg-gray-900 text-white rounded-lg h-12 px-6 font-medium">
              Add Address
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
