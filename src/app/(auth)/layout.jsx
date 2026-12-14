import Footer from '@/components/common/Footer';
import Navbar from '@/components/common/Navbar';
import Topver from '@/components/common/Topver';
import React from 'react'

export default function Authlayout  ({ children })  {
  return (
    <>
        <Topver />
        <Navbar />

      { children }

        <Footer />

    </>
  );
}


