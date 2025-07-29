"use client"


import { Button, } from "antd"
import { Home, Search, ArrowLeft,  } from "lucide-react"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        {/* 404 Number */}
        <div className="relative">
          <h1 className="text-9xl md:text-[12rem] font-bold text-slate-200 select-none">404</h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white rounded-full p-6 shadow-lg">
              <Search className="h-12 w-12 text-slate-400" />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Page Not Found</h2>
          <p className="text-lg text-slate-600 max-w-md mx-auto">
            Sorry, we couldn&#39;t find the page you&#39;re looking for. It might have been moved, deleted, or you entered the
            wrong URL.
          </p>
        </div>

        {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
          <Button
           
            
            className="min-w-[160px] h-12 bg-[#222934] hover:from-blue-700 hover:to-blue-800 text-white font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 border-0"
          >
            <Link href="/" className="flex items-center justify-center gap-2">
              <Home className="h-4 w-4" />
              <span>Go Home</span>
            </Link>
          </Button>

          <Button
            
            onClick={() => window.history.back()}
            className="min-w-[160px] h-12 border-2 border-slate-300 text-slate-700 font-semibold hover:border-slate-400 hover:bg-slate-50 hover:text-slate-800 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 bg-white"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            <span>Go Back</span>
          </Button>
        </div>


     

     
      </div>
    </div>
  )
}
