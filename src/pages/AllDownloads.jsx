import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import Preview from '../components/Preview'
import { Box,Typography,Stack,Button, Grid} from '@mui/material'


const AllDownloads = () => {

const [resumeDatas,setResumeDatas]=useState([])
useEffect(()=>{
  getAllData()
},[])

const getAllData =async()=>{
  try{
    let apiResponse =await axios.get(`https://resumebuilderbe-qjch.onrender.com/resumeDatas`)
    if(apiResponse.status==200){
      setResumeDatas(apiResponse.data)
    }else{
      toast.error('something went wrong while fetching data')
    }
  }catch(error){
    console.log(error)
    toast.error('something happens')
  }
}

  return (
    <Box sx={{m:12}}>
      <Stack direction={'row'} sx={{justifyContent:'space-between'}}>

        <Box>
              <Typography variant='h4'>All Downloaded Resume Details</Typography>
              <Typography variant='p'>Total Downloaded resumes from our site is</Typography>
        </Box>
        <Button variant='contained'>View In Chart</Button>
      </Stack>
      <Grid container spacing={4} sx={{mt:5}}>
        {
          resumeDatas?.map((eachData)=>(
            <Grid component={Link} to={`/${eachData.id}/resume`} sx={{textDecoration:'none'}} size={4}>
              <Preview resumeData={eachData}/>
        
      </Grid>
      
          ))
        }
        </Grid>
        </Box>

    
  )
}

export default AllDownloads
