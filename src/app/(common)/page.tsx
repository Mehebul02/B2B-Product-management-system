import BrandsSection from "@/components/brands-section/BrandsSection";

import UsageInstructionsPage from "@/components/usage-instruction/UsageInstruction";
import QuotationTable from "../../components/product-request-table/MainTable";


const HompPage = () => {
  return (
    <div>
     
      <BrandsSection></BrandsSection>
      <UsageInstructionsPage></UsageInstructionsPage>
      <QuotationTable />

   
    </div>

  )
  ;
};

export default HompPage;
