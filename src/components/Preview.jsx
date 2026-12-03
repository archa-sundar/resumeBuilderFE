import React from "react";
import { Box, Button, Typography } from "@mui/material";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";

const Preview = ({ resumeData }) => {
  return (
    <Box>
      <Paper elevation={2} sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ m: 1, fontWeight: "bold" }}>
          {resumeData?.fullName}
        </Typography>
        <Typography sx={{ m: 1 }}>Location:{resumeData?.location}</Typography>

        <Typography sx={{ m: 1 }}>Email:{resumeData?.email}</Typography>
        <Typography sx={{ m: 1 }}>Phone:{resumeData?.contactNumber}</Typography>
        <Typography sx={{ m: 1 }}>{resumeData?.jobRole}</Typography>

        <Typography sx={{ m: 1 }}>LinkedIn :{resumeData?.linkedinLink}</Typography>
        <Typography sx={{ m: 1 }}> Github:{resumeData?.githubLink}</Typography>
        {/* <Typography sx={{m:1}}  >{resumeData?.location}</Typography> */}
        <Divider />

        <Typography variant="h5" sx={{ m: 1, fontWeight: "bold" }}>
          Professional Summary
        </Typography>
        <Typography variant="p">Summary</Typography>
        <Divider />
        <Typography variant="h5" sx={{ m: 1, fontWeight: "bold" }}>
          {" "}
          Technical Skills
        </Typography>

{
  resumeData?.skills?.map((eachSkill,index)=>(
    <Button key={index}>{eachSkill}</Button>
  ))
}

        <Divider />
        <Typography variant="h5" sx={{ m: 1, fontWeight: "bold" }}>
          Education
        </Typography>

        <Typography sx={{ m: 1 }}>{resumeData?.degree}</Typography>
        <Typography sx={{ m: 1 }}>{resumeData?.university}</Typography>
        <Typography sx={{ m: 1 }}>{resumeData?.yog}</Typography>
        <Typography sx={{ m: 1 }}>{resumeData?.skills}</Typography>
        <Typography sx={{ m: 1 }}>{resumeData?.summary}</Typography>
      </Paper>
    </Box>
  );
};

export default Preview;