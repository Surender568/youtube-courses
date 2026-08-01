import React, { useEffect } from 'react'
import Jumbotron from '../jumbotron/Jumbotron'
import { Button, Container } from 'reactstrap'


const Home = () => {
  useEffect(()=>{
    document.title = "Home || Learncodewith Surender"
  }, [])
  return (
    <div>
        <Jumbotron className='text-center'>
                <h1>Learncodewith Surender</h1>
                <p tag="div">This is developed by Learncodewith Surender for learning purpose, Its backend is on spring boot and frontend on react js</p>

                <Container tag={'div'}>
                  <Button color='primary' outline>Start Using</Button>
                </Container>

        </Jumbotron>
    </div>
  )
}

export default Home