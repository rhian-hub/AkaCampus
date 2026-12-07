function AdmissionContent({ requirements, steps, admissionNote }) {
  return (
    <div className="admission-layout">
      <section>
        <div className="section-heading">
          <div>
            <h2>Admission requirements</h2>
            <p className="muted">Requirements are grouped by applicant category.</p>
          </div>
        </div>
        {requirements?.length ? (
          <div className="admission-category-list">
            {requirements.map((category, index) => (
              <section className="semester-card" key={`${category.category}-${index}`}>
                <h3 className="admission-category-title">{category.category}</h3>
                <ul className="subject-list">
                  {(category.items || []).map((item, itemIndex) => (
                    <li key={`${item}-${itemIndex}`}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ) : (
          <div className="empty-state"><p>Admission requirements have not been provided by this college yet.</p></div>
        )}
      </section>
      <aside className="content-card admission-process">
        <span className="eyebrow">HOW TO APPLY</span>
        <h2>Application process</h2>
        {admissionNote && <p className="muted">{admissionNote}</p>}
        {steps?.length ? (
          <ol className="steps-list">
            {steps.map((step, index) => (
              <li key={`${step}-${index}`}><span>{step}</span></li>
            ))}
          </ol>
        ) : (
          <p className="muted">Application steps have not been provided yet.</p>
        )}
      </aside>
    </div>
  );
}

export default AdmissionContent;
