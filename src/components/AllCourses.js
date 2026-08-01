import React, { useEffect, useState } from "react";
import Course from "./Course";
import base_url from "../api/bootapi";
import axios from "axios";
import { toast } from "react-toastify";

const AllCourses = () => {
  useEffect(() => {
    document.title = "All Courses || Learncodewith Surender";
  }, []);

  // function to call server

  const getAllCoursesFromServer = () => {
    return axios
      .get(`${base_url}/courses`)
      .then((response) => {
        console.log(response.data);
        toast.success("courses has been loaded successfully!");
        setCourses(response.data);
      })
      .catch((error) => {
        console.log(error);
        toast.error("Something went wrong!!");
      });
  };

  // Calling Loading course function
  useEffect(() => {
    getAllCoursesFromServer();
  }, []);

  const [courses, setCourses] = useState([]);

  const updateCourses = (id) => {
    setCourses(courses.filter((c) => c.id != id));
  };
  return (
    <div>
      <h1>AllCourses</h1>
      <p>List of courses are as follows</p>
      {courses.length > 0
        ? courses.map((item) => <Course key={item.id} course={item} update={updateCourses} />)
        : "No Courses"}
    </div>
  );
};

export default AllCourses;
