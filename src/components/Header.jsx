import { Box, Stack } from '@mui/material'
import React from 'react'
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { IoDocumentTextOutline } from "react-icons/io5";
import Tooltip from '@mui/material/Tooltip';
import { Link } from 'react-router-dom';


const Header = () => {
  return (
   <Box sx={{ flexGrow: 1 }}>
      <AppBar sx={{backgroundColor:'#626B3F'}} position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
          <IoDocumentTextOutline />
          </IconButton>
          <Typography variant="h5" component="h1" sx={{ flexGrow: 1 }}>
            Resume Builder
          </Typography>
         <Stack direction={'row'} spacing={5} sx={{alignItems:'center'}}>
          <Link style={{textDecoration:'none',color:'white',fontWeight:'bold'}} to={'/downloads'}>All Downloads</Link>
          <Link style={{textDecoration:'none',color:'white',fontWeight:'bold'}} to={'/resumes'}>All Resumes</Link>
         </Stack>
           <Tooltip   title  ="An AI rBuilder suggest job-specific keywords, professional summaries, and skill recommendations to make the resume more effective and ATS (Applicant Tracking System) friendly. The main goal of the AI Powered Resume Builder is to simplify the resume creation process and help job seekers build professional, well-structured resumes in a few minutes. Users can select templates, edit content, preview their resume, and download it in formats such as PDF." placement="bottom-start">
          <Button sx={{fontSize:18}} color='white'>ABOUT US</Button>
        </Tooltip>
        </Toolbar>
      </AppBar>
      
    </Box>

    
  )
}

export default Header