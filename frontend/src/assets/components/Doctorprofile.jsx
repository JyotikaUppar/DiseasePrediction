const DoctorProfile = ({ doctors }) => {
  return (
    <article className="mw-doctor-grid">
      {doctors.map((doctor) => (
        <div key={doctor.id} className="mw-card mw-doctor-card">
          <img
            src={doctor.image_link}
            alt={`Dr. ${doctor.name}`}
            onError={(event) => {
              event.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                doctor.name
              )}&background=ccfbf1&color=0f766e&size=96`;
            }}
          />

          <div className="mw-doctor-card__body">
            <div>
              <h3>{doctor.name}</h3>
              <span className="mw-badge mw-badge-primary">{doctor.speciality}</span>
            </div>

            <p className="mw-doctor-card__experience">
              {doctor.experience} years experience
            </p>

            <div className="mw-doctor-card__address">
              <span className="mw-label">Work address</span>
              <p>{doctor.work_address}</p>
            </div>
          </div>

          <div className="mw-doctor-card__actions">
            <a href={`tel:${doctor.mobile_no}`} className="mw-btn mw-btn-primary mw-btn-sm">
              Contact
            </a>
            <a href={`tel:${doctor.mobile_no}`} className="mw-btn mw-btn-secondary mw-btn-sm">
              Profile
            </a>
          </div>
        </div>
      ))}
    </article>
  );
};

export default DoctorProfile;
