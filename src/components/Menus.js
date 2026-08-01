import React from "react";
import { Link } from "react-router-dom";
import { ListGroup, ListGroupItem } from "reactstrap";

const Menus = () => {
  return (
    <ListGroup>
      <Link className="list-group-item list-group-item-action"  to="/">
        Home
      </Link>
      <Link className="list-group-item list-group-item-action"  to="/view-courses">
        ViewCourses
      </Link>
      <Link className="list-group-item list-group-item-action"  to="/add-course">
        AddCourses
      </Link>
      <Link className="list-group-item list-group-item-action"  to="#">
        About
      </Link>
      <Link className="list-group-item list-group-item-action" to="#">
        Contact Us
      </Link>
    </ListGroup>
  );
};

export default Menus;
