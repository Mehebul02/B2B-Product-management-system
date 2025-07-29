
import UsageInstructionsPage from "@/components/usage-instruction/UsageInstruction";
import QuotationTable from "../../components/product-request-table/MainTable";
import BrandsPage from "@/components/brands-section/BrandsSection";


const HomePage = () => {
  return (
    <div style={{ overflowX: 'auto' }}>
          <BrandsPage />
          <UsageInstructionsPage />
          <QuotationTable />
         
        </div>

  )
  ;
};

export default HomePage;
