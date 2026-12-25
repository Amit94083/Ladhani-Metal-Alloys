import ProductEnquiry from './ProductEnquiry';

export default function GradeQuoteForm({ grade }) {
  const gradeLabel = `${grade.name} (${grade.uns})`;
  const defaultForm = grade.forms?.[0] || '';

  return (
    <ProductEnquiry
      preselectedMaterial="Stainless Steel"
      preselectedGrade={gradeLabel}
      preselectedForm={defaultForm}
      availableForms={grade.forms || grade.availableForms}
      heading={`Get a Quote for ${grade.name}`}
      subheading={`Select your required product form, dimensions, and quantity for ${gradeLabel} to send an enquiry directly to our sales desk via WhatsApp.`}
    />
  );
}
