import BrandsSection from "@/components/brands-section/BrandsSection";
import Container from "@/components/shared/Container";
import UsageInstructionsPage from "@/components/usage-instruction/UsageInstruction";
import QuotationTable from "../../components/product-request-table/MainTable";


const HompPage = () => {
  return (
    <div>
     <Container>
      <BrandsSection></BrandsSection>
      <UsageInstructionsPage></UsageInstructionsPage>
      <QuotationTable />

     </Container>
    </div>

  )
  ;
};

export default HompPage;
