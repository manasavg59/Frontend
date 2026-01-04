import {Box, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Table from '../components/Table'
import FloatButton from '../components/FloatButton'
import axios from 'axios';
import { toast } from 'react-toastify';
import { host } from '../components/api';
import FloatingActionButtons from '../components/FloatButton';
export default function View() {

const [expense,setExpense]=useState([]);
const fetchData=async()=>{
  try {
    
    const res = await axios.get(`${host}/view`);
    if(res.data.success){
    setExpense(res.data.data)
    }
    
  } catch (error) {
    console.log(error)
    toast.error(res.data.message)
    
  }
}
console.log("this is data",+expense)
//useEffect
useEffect (()=>{
  fetchData();
},[])

  return (
    <div>
        <Typography sx={{textAlign:'center',fontWeight:'bold'}}> 
            Expense Tracker
        </Typography>
        <Box>
           <Table fetchData={expense}/>
           <FloatingActionButtons/>
        </Box>

    </div>
  )
}
