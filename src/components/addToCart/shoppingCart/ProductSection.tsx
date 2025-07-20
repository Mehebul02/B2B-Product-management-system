import { Check, X } from "lucide-react";

const ProductSection = () => {
     const products = [
    {
      brand: "Allen-Bradly",
      partNumber: "Part Number",
      quantity: 1,
      unitPrice: 500,
      total: "780.222",
      eta: "20 Days",
      country: "USA",
    },
    {
      brand: "Allen-Bradly",
      partNumber: "Part Number",
      quantity: 1,
      unitPrice: 500,
      total: "780.222",
      eta: "15 Days",
      country: "USA",
    },
    {
      brand: "Allen-Bradly",
      partNumber: "Part Number",
      quantity: 1,
      unitPrice: 500,
      total: "780.222",
      eta: "10 Days",
      country: "USA",
    },
    {
      brand: "Allen-Bradly",
      partNumber: "Part Number",
      quantity: 1,
      unitPrice: 500,
      total: "780.222",
      eta: "5 Days",
      country: "USA",
    },
    {
      brand: "Allen-Bradly",
      partNumber: "Part Number",
      quantity: 1,
      unitPrice: 500,
      total: "780.222",
      eta: "8 Days",
      country: "USA",
    },
  ]

  const contactAgents = [
    { email: "Abcdhash565@gmail.com", active: true },
    { email: "safaazam56@gmail.com", active: false },
  ]
    return (
        <section>
             {/* Products Section */}
        <div className="mb-8 font-roboto">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Products</h2>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse rounded-lg overflow-hidden shadow-sm">
              <thead>
                <tr className="bg-slate-700 text-white text-center">
                  <th className=" py-4 px-6 font-medium text-center">Brand</th>
                  <th className=" py-4 px-6 font-medium text-center">Part Number</th>
                  <th className=" py-4 px-6 font-medium text-center">Quantity</th>
                  <th className=" py-4 px-6 font-medium text-center">Unit Price</th>
                  <th className=" py-4 px-6 font-medium text-center">Total</th>
                  <th className=" py-4 px-6 font-medium text-center">ETA</th>
                  <th className=" py-4 px-6 font-medium text-center">Country of Origin</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {products.map((product, index) => (
                  <tr key={index} className="border-b border-gray-200 last:border-b-0 text-center">
                    <td className="py-4 px-6 text-gray-900">{product.brand}</td>
                    <td className="py-4 px-6 text-gray-700">{product.partNumber}</td>
                    <td className="py-4 px-6 text-gray-700 text-center">{product.quantity}</td>
                    <td className="py-4 px-6 text-gray-700">${product.unitPrice}</td>
                    <td className="py-4 px-6 text-gray-700">{product.total}</td>
                    <td className="py-4 px-6 text-gray-700">{product.eta}</td>
                    <td className="py-4 px-6 text-gray-700">{product.country}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

         {/* Contact Agents Section */}
        <div className="mb-8 font-roboto">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 ">Contact Agents for this Request/Order</h2>

          <div className="flex flex-wrap gap-4">
            {contactAgents.map((agent, index) => (
              <div
                key={index}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg border ${
                  agent.active ? "bg-slate-700 text-white border-slate-700" : "bg-white text-gray-700 border-gray-300"
                }`}
              >
                <span className="text-sm">{agent.email}</span>
                {agent.active ? <Check className="h-4 w-4" /> : <X className="h-4 w-4 text-red-500" />}
              </div>
            ))}
          </div>
        </div>
        </section>
    );
};

export default ProductSection;