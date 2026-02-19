import React from 'react'
import { Form, FormControl, Button} from "react-bootstrap";

function Search() {
  return (
    <>
      {/* Search Section */}
      <Form className="d-flex mx-auto my-3 my-lg-0 w-50 w-lg-50">
        <FormControl
          type="search"
          placeholder="Search for products..."
          className="me-2 rounded-pill"
        />
        <Button variant="dark" className="rounded-pill px-4">
          <i className="bi bi-search"></i>
        </Button>
      </Form>
    </>
  )
}

export default Search