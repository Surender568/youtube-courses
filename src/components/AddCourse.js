import axios from "axios";
import React, { useEffect, useState } from "react";
import { Button, Container, Form, FormGroup, Input } from "reactstrap";
import base_url from "../api/bootapi";
import { toast } from "react-toastify";
const AddCourse = () => {
  useEffect(() => {
    document.title = "AddCourse || Learncodewith Surender";
  }, []);

  const [course, setCourse] = useState({});
  // Form handler function
  const handleForm = (e) => {
    console.log(course);
    postDataToServer(course);

    e.preventDefault();
  };

  // creating function to post data on server

  const postDataToServer = (data) => {
    axios
      .post(`${base_url}/courses`, data)
      .then((response) => {
        console.log(response);
        // console.log("success")
        toast.success("Course added Successfully!");
        setCourse({ id: "", title: "", description: "" });
      })
      .catch((error) => {
        console.log(error);
        // console.log("Error")
        toast.error("Error ! Something went wrong");
      });
  };
  return (
    <>
      <h1 className="text-center my-3">Fill Course Detail</h1>
      <Form onSubmit={handleForm}>
        <Container>
          {/* Course ID Field */}
          <FormGroup>
            <label htmlFor="userId" className="fw-bold">
              Course ID
            </label>
            <Input
              type="text"
              placeholder="Enter ID Here"
              name="userId"
              value={course.id}
              id="userId"
              onChange={(e) => {
                setCourse({ ...course, id: e.target.value });
              }}
            />
          </FormGroup>

          {/* Course Title Field */}
          <FormGroup>
            <label htmlFor="title" className="fw-bold">
              Course Title
            </label>
            <Input
              type="text"
              placeholder="Enter Title Here"
              id="title"
              value={course.title}
              onChange={(e) => {
                setCourse({
                  ...course,
                  title: e.target.value,
                });
              }}
            />
          </FormGroup>

          {/* Course Description Field */}
          <FormGroup>
            <label htmlFor="description" className=" fw-bold">
              Course Description
            </label>
            <Input
              type="textarea"
              placeholder="Enter Description Here"
              id="description"
              value={course.description}
              style={{ height: 150 }}
              onChange={(e) => {
                setCourse({
                  ...course,
                  description: e.target.value,
                });
              }}
            />
          </FormGroup>

          <Container className="text-center">
            <Button type="submit" color="success" outline >
              Add Course
            </Button>
            <Button
              color="warning"
              className="ms-2"
              outline
              type="reset"
              onClick={() => {
                setCourse({ id: "", title: "", description: "" });
              }}
            >
              Clear
            </Button>
          </Container>
        </Container>
      </Form>
    </>
  );
};

export default AddCourse;
