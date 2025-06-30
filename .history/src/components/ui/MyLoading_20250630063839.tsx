"use client";
import Lottie from "lottie-react";
<<<<<<< HEAD

// @ts-expect-error: JSON import for Lottie animation, TypeScript does not recognize JSON modules by default
import blogLoading from "@/assets/BlogLoading.json";
=======
import blogLoading from "@/assets";
>>>>>>> 3176f2800809adf7224eb187e95061258cb68519
import { useEffect, useState } from "react";

const MyLoading = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  if (!isClient) return null;
  
  return (
    <div className="h-full w-full flex justify-center items-center">
      {isClient && (
        <Lottie className="h-96 pt-5" animationData={blogLoading} loop={true} />
      )}
    </div>
  );
};

export default MyLoading;
