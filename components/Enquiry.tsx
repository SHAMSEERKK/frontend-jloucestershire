import EnquiryForm from "./EnquiryForm";

// The contact page's message form, set like the booking section on the home page: the form's card
// centred on white. The FAQ follows on the same background, as it does after booking.
export default function Enquiry() {
  return (
    <section id="enquiry" className="scroll-mt-header-compact bg-background">
      <div className="container-fill py-section">
        <EnquiryForm />
      </div>
    </section>
  );
}
