// File: src/app/(adminDashboard)/dashboard/order/[id]/page.tsx

"use client";
import { useParams } from "next/navigation";
import OrderDetailsPage from "@/components/dashboard/order/OrderDetails";

export default function OrderDetailsRoute() {
  const params = useParams();
  const id = params?.id as string;

  console.log("✅ Route param ID:", id); // Make sure this prints a valid ID like "ORD001"

  return <OrderDetailsPage orderId={id} />; // This must pass the prop!
}
