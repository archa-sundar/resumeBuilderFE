import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import JobRole from "../assets/jobRole.json";
import summaries from "../assets/summaries.json";
import JobSkills from "../assets/JobSkills.json";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


const Form = ({ setResumeData, resumeData }) => {


  const navigate = useNavigate()

  const steps = [
    "Basic Information",
    "Contact Details",
    "Educational Details",
    "Review & Submit",
  ];
  const [activeStep, setActiveStep] = React.useState(0);
  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const onJobRoleSelect = (role) => {
    setResumeData({
      ...resumeData,
      summary: summaries[role],
      skills: JobSkills[role],
      JobRole: role,
    });
  };

  const handleSubmit = async () => {
    try {
      if (
        resumeData.fullName == "" ||
        resumeData.location == "" ||
       resumeData.JobRole == "" ||
        resumeData.email == "" ||
        resumeData.contactNumber == 0 ||
        resumeData.linkedinLink == "" ||
        resumeData.githubLink == "" ||
        resumeData.degree == "" ||
        resumeData.university == "" ||
        resumeData.yog == 0 ||
        resumeData.skills == [] ||
        resumeData.summary == ""
      ) {
        toast.error("Please fill the form");
      } else {
        let apiResponse = await axios.post(
          "https://resumebuilderbe-qjch.onrender.com/resumeDatas",
          resumeData,
        );

        console.log(apiResponse);
        
        if (apiResponse.status == 201) {
          toast.error("Successfully resume added");
          navigate(`/${apiResponse.data.id}/resume`)
        } else {
          toast.error("Failed to add resume");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("Api called failed");
    }
  };

  const renderForm = () => {
    switch (activeStep) {
      case 0:
        return (
          <>
            <Typography variant="h4" sx={{ fontWeight: "bold" }}>
              Personal Details
            </Typography>
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, fullName: e.target.value })
              }
              value={resumeData.fullName}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="Full Name"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, location: e.target.value })
              }
              value={resumeData.location}
              sx={{ width: "100%", mb: 3 }}
              id="standard-basic"
              label="Location"
              variant="standard"
            />
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">Job Role</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                label="Job Role"
                onChange={(e) => onJobRoleSelect(e.target.value)}
              >
                {JobRole.jobRoles.map((eachJob, index) => (
                  <MenuItem value={eachJob} key={index}>
                    {eachJob}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </>
        );

        break;

      case 1:
        return (
          <>
            <Typography variant="h4" sx={{ fontWeight: "bold" }}>
              Contact Details
            </Typography>
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, email: e.target.value })
              }
              value={resumeData.email}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="Email"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, contactNumber: e.target.value })
              }
              value={resumeData.contactNumber}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="Contact Number"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, linkedinLink: e.target.value })
              }
              value={resumeData.linkedinLink}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="LinkedIn Link"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, githubLink: e.target.value })
              }
              value={resumeData.githubLink}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="Github Link"
              variant="standard"
            />
          </>
        );

        break;

      case 2:
        return (
          <>
            <Typography variant="h4" sx={{ fontWeight: "bold" }}>
              Educational Details
            </Typography>
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, degree: e.target.value })
              }
              value={resumeData.degree}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="Bachelor's Degree"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, university: e.target.value })
              }
              value={resumeData.university}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="University/College Name"
              variant="standard"
            />
            <TextField
              onChange={(e) =>
                setResumeData({ ...resumeData, yog: e.target.value })
              }
              value={resumeData.yog}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="Year of Graduation"
              variant="standard"
            />
          </>
        );

        break;

      case 3:
        return (
          <>
            <Typography sx={{ fontSize: 18 }}>
              Our AI will generate Skills & Summary according to your job role.
              Click the Generate AI Skill & Summary button to Proceed.
            </Typography>
          </>
        );

        break;

      default:
        break;
    }
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};

          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Box sx={{ flex: "1 1 auto" }} />
            <Button sx={{ fontWeight: "bold" }} onClick={handleReset}>
              Generate AI Skills & Summary{" "}
            </Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          {renderForm()}
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: "1 1 auto" }} />

            

            {activeStep === steps.length - 1 ? (
              <Button onClick={handleSubmit}>Finish</Button>
            ) : (
              <Button onClick={handleNext}>Next</Button>
            )}
          </Box>
        </React.Fragment>
      )}
    </Box>
  );
};

export default Form;