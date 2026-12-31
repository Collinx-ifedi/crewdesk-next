import EnquiryForm from '@/components/EnquiryForm';

export const metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <>
      <div className="green page-head"><div className="container"><h1>Contact us</h1><p>Project and general enquiries.</p></div></div>
      <section className="section "><div className="container"><h2 className="reveal">Send an enquiry</h2><EnquiryForm /></div></section>
      <section className="section white"><div className="container"><h2 className="reveal">Company details</h2><p><a href="mailto:contact@crewdeskltd.com">contact@crewdeskltd.com</a></p><p>Office: <span>No. 14 Amazing Estate, Port Harcourt, Rivers State, Nigeria</span></p></div></section>
    </>
  );
}
