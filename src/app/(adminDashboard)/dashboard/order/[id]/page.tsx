"use client"
import OrderDetailsPage from "@/components/dashboard/order/OrderDetails"
import { useParams } from "next/navigation"



export default function OrderDetailsRoute() {

const id = useParams().id as string




  return <OrderDetailsPage
   orderId={id}
    />
}
