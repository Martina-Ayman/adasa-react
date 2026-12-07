import TermsContent from "../../Component/Terms/TermsContent";
import TermsHeader from "../../Component/Terms/TermsHeader";

export default function Terms() {
  return <>
  <main className=" grow pt-20">
    <div className="bg-[#0a0a0a]">
        <TermsHeader/>
        <TermsContent/>
    </div>

  </main>
  
  </>
}
