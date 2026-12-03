import {
  Container,
  Typography,
  Box,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  Button,
} from "@mui/material";

import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const AllResumes = () => {
  const [resumData, setResumData] = useState([]);
const [dummyData,setDummyData] =useState([])

  useEffect(() => {
    getResumeData();
  }, []);

  const getResumeData = async () => {
    try {
      let apiResponse = await axios.get("https://resumebuilderbe-qjch.onrender.com/resumeDatas");

      if (apiResponse.status === 200) {
        setResumData(apiResponse.data);
        setDummyData(apiResponse.data)
      }
    } catch (error) {
      console.log(error);
      toast.error("API Fetching Failed");
    }
  };

  const deleteResume = async (id) => {
    try {
      let apiResponse = await axios.delete(
        `https://resumebuilderbe-qjch.onrender.com/resumeDatas/${id}`,
      );

      if (apiResponse.status === 200) {
        toast.success("Resume deleted successfully");
        getResumeData();
      }
    } catch (error) {
      console.log(error);
      toast.error("Resume deletion failed");
    }
  };

  const onSearch = (value) => {
    let filteredVal = dummyData.filter((eachData) =>
      eachData.JobRole.toLowerCase().includes(value.toLowerCase()),
    );
    setResumData(filteredVal)
  };

  return (
    <Container
      sx={{
        my: 5,
        textAlign: "center",
        fontFamily: "Solway, sans-serif",
      }}
    >
      <Typography variant="h4" sx={{ mb: 5 }}>
        All Saved Resumes
      </Typography>

      <Typography variant="subtitle1">
        All resumes submitted to the platform in one place, allowing
        administrators or recruiters to efficiently view, search, filter, and
        manage candidate profiles. It provides a quick overview of available
        candidates and their key details, making the recruitment and
        candidate-selection process more organized and efficient.
      </Typography>

      <Box sx={{ px: { xs: 2, md: 10, lg: 20 }, my: 5 }}>
        <TextField
        onChange={(e)=>onSearch(e.target.value)}
          sx={{ width: "100%" }}
          type="search"
          size="small"
          id="search"
          label="Search Candidates By Their Job Roles"
        />
      </Box>

      <TableContainer component={Paper}>
        <Table size="small">
          <TableHead sx={{ bgcolor: "black" }}>
            <TableRow>
              <TableCell sx={{ color: "white" }}>#</TableCell>
              <TableCell sx={{ color: "white" }}>Resume</TableCell>
              <TableCell sx={{ color: "white" }}>Job Role</TableCell>
              <TableCell sx={{ color: "white" }}>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {resumData.length > 0 ? (
              resumData.map((each, index) => (
                <TableRow key={each.id}>
                  <TableCell>{index + 1}</TableCell>

                  <TableCell>{each.fullName}</TableCell>

                  <TableCell>{each.JobRole}</TableCell>

                  <TableCell>
                    <Button
                      color="error"
                      variant="contained"
                      size="small"
                      onClick={() => deleteResume(each.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No Resumes Added Yet!!
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default AllResumes;
