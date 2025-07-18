import { Button } from "@/components/ui/button"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
interface Props {
    open: boolean
    onClose: () => void
}
export default function ProfitMargin({ open, onClose }: Props) {
    const supplierData = [
        { brand: "Allen-Brady", supplier: "Supplier", quantity: 1, unitPrice: "4.51", profitMargin: "00" },
        { brand: "Allen-Brady", supplier: "Supplier", quantity: 1, unitPrice: "7.5", profitMargin: "7.5" },
        { brand: "Allen-Brady", supplier: "Supplier", quantity: 1, unitPrice: "8", profitMargin: "8" },
        { brand: "Allen-Brady", supplier: "Supplier", quantity: 1, unitPrice: "10", profitMargin: "10" },
        { brand: "Allen-Brady", supplier: "Supplier", quantity: 1, unitPrice: "15", profitMargin: "15" },
    ]


    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto">
                <div className=" ">
                    <div className="!max-w-7xl  rounded-lg border border-gray-300 p-6">
                        <h1 className="text-2xl font-semibold text-center mb-8 text-gray-800 font-roboto">Add Profit Margin</h1>

                        <div className="mb-4">
                            <h2 className="text-gray-600 font-medium mb-4 font-roboto">Suppliers</h2>

                            <div className="border border-gray-200 rounded-lg overflow-hidden">
                                <Table>
                                    <TableHeader>
                                        <TableRow className="bg-slate-700 hover:bg-slate-700 font-roboto">
                                            <TableHead className="text-white font-medium text-center py-3">Brand</TableHead>
                                            <TableHead className="text-white font-medium text-center py-3">Supplier</TableHead>
                                            <TableHead className="text-white font-medium text-center py-3">Quantity</TableHead>
                                            <TableHead className="text-white font-medium text-center py-3">Unit Price</TableHead>
                                            <TableHead className="text-white font-medium text-center py-3">Profit Margin</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {supplierData.map((row, index) => (
                                            <TableRow key={index} className="border-b border-gray-200">
                                                <TableCell className="text-center py-4 text-gray-700">{row.brand}</TableCell>
                                                <TableCell className="text-center py-4 text-gray-700">{row.supplier}</TableCell>
                                                <TableCell className="text-center py-4 text-gray-700">{row.quantity}</TableCell>
                                                <TableCell className="text-center py-4 text-gray-700">{row.unitPrice}</TableCell>
                                                <TableCell className="text-center py-4 text-gray-700">{row.profitMargin}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>

                        <Button className="w-full bg-slate-700 hover:bg-slate-800 text-white py-3 text-base font-medium mt-6 font-roboto">
                            Save
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>

    )
}
