import axios from 'axios'
import React, { useEffect } from 'react'
import { Button, Card, CardBody, CardSubtitle, CardText, Container } from 'reactstrap'
import base_url from '../api/bootapi'
import { toast } from 'react-toastify'

const Course = ({course, update}) => {
        
        const deleteCourse = (id)=>{
                axios.delete(`${base_url}/courses/${id}`).then((response)=>{
                        toast.success("Course deleted!")
                        update(id);
                }).catch((error)=>{
                        toast.error("Course not deleted !! Server Problem")
                })
        }
  return (

        <Card tag={'div'} className='text-center'>
                <CardBody tag={'div'}>
                        <CardSubtitle className='fw-bold' tag={'div'}>{course.title}</CardSubtitle>
                        <CardText tag={'div'}>{course.description}</CardText>
                        <Container tag={'div'} className='text-center'>
                                <Button outline color='danger' onClick={()=>{
                                        deleteCourse(course.id);
                                }}>Delete</Button>
                                <Button color='warning' className='ms-2' outline>Update</Button>
                        </Container>
                </CardBody>
        </Card>
  )
}

export default Course