import {
  TextField,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  FormControl,
} from "@mui/material";

const SectionHeading = ({ eyebrow, title }) => (
  <div className="mw-section-heading">
    <span className="mw-label">{eyebrow}</span>
    <h3>{title}</h3>
  </div>
);

const PatientForm = ({
  profileData,
  handleInputChange,
  handleFormSubmit,
  patientData,
}) => {
  if (!patientData.new_patient) return null;

  return (
    <div className="mw-card mw-profile-form mw-animate-in">
      <div className="mw-form-copy">
        <span className="mw-eyebrow">First time here?</span>
        <h2>Set up your health profile</h2>
        <p>
          Add the basics once so MediWare can keep your dashboard, records, and
          recommendations organized.
        </p>
      </div>

      <form onSubmit={handleFormSubmit}>
        <SectionHeading eyebrow="Step 1" title="Personal information" />
        <Grid container spacing={2} className="mb-8">
          <Grid item xs={12} sm={6}>
            <TextField required name="first_name" label="First name" fullWidth value={profileData.first_name || ""} onChange={handleInputChange} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField required name="last_name" label="Last name" fullWidth value={profileData.last_name || ""} onChange={handleInputChange} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField required name="age" label="Age" type="number" fullWidth value={profileData.age || ""} onChange={handleInputChange} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel id="sex-label">Sex</InputLabel>
              <Select required name="sex" labelId="sex-label" value={profileData.sex || ""} onChange={handleInputChange} label="Sex">
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Others">Others</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField name="dob_day" label="Birth day" fullWidth value={profileData.dob_day || ""} onChange={handleInputChange} />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField name="dob_month" label="Birth month" fullWidth value={profileData.dob_month || ""} onChange={handleInputChange} />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField name="dob_year" label="Birth year" fullWidth value={profileData.dob_year || ""} onChange={handleInputChange} />
          </Grid>
        </Grid>

        <SectionHeading eyebrow="Step 2" title="Health metrics" />
        <Grid container spacing={2} className="mb-8">
          <Grid item xs={12} sm={6}>
            <TextField name="height" label="Height (cm)" type="number" fullWidth value={profileData.height || ""} onChange={handleInputChange} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField name="weight" label="Weight (kg)" type="number" fullWidth value={profileData.weight || ""} onChange={handleInputChange} />
          </Grid>
          <Grid item xs={12}>
            <TextField name="medical_history" label="Medical history" helperText="Separate entries with commas." fullWidth multiline rows={3} value={profileData.medical_history || ""} onChange={handleInputChange} />
          </Grid>
          <Grid item xs={12}>
            <TextField name="current_med" label="Current medications" helperText="Separate entries with commas." fullWidth multiline rows={3} value={profileData.current_med || ""} onChange={handleInputChange} />
          </Grid>
        </Grid>

        <SectionHeading eyebrow="Step 3" title="Lifestyle" />
        <Grid container spacing={2} className="mb-8">
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel id="exercise-label">Exercise</InputLabel>
              <Select labelId="exercise-label" value={profileData.exercise || ""} onChange={handleInputChange} name="exercise" label="Exercise">
                <MenuItem value="Yoga">Yoga</MenuItem>
                <MenuItem value="Mild">Mild - walks or jogs</MenuItem>
                <MenuItem value="Heavy">Heavy - running or lifting</MenuItem>
                <MenuItem value="No">No exercise</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel id="diet-label">Diet</InputLabel>
              <Select labelId="diet-label" value={profileData.diet || ""} onChange={handleInputChange} name="diet" label="Diet">
                <MenuItem value="Vegan">Vegan</MenuItem>
                <MenuItem value="Vegetarian">Vegetarian</MenuItem>
                <MenuItem value="Non-Vegetarian">Non-vegetarian</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel id="alcohol-label">Alcohol consumption</InputLabel>
              <Select required name="alcohol_cons" labelId="alcohol-label" value={profileData.alcohol_cons || ""} label="Alcohol consumption" onChange={handleInputChange}>
                <MenuItem value="No">No</MenuItem>
                <MenuItem value="Mild">Mild</MenuItem>
                <MenuItem value="high">High</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel id="smoke-label">Smoking</InputLabel>
              <Select name="smoke_cons" labelId="smoke-label" value={profileData.smoke_cons || ""} label="Smoking" onChange={handleInputChange}>
                <MenuItem value="No">No</MenuItem>
                <MenuItem value="Mild">Mild</MenuItem>
                <MenuItem value="high">High</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        <button type="submit" className="mw-btn mw-btn-primary mw-btn-lg w-full">
          Save Health Profile
        </button>
      </form>
    </div>
  );
};

export default PatientForm;
