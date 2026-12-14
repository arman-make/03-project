import Footer from "@/components/common/Footer";
import Navbar from "@/components/common/Navbar";
import Topver from "@/components/common/Topver";


export default function MainLayout({ children }) {
  return (
    <>
    <Topver />
     <Navbar />

      <main>{children}</main>

        <Footer />
    </>
  );
}
