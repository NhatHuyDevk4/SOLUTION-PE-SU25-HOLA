import { useEffect, useState } from "react";
import {
  Accordion,
  Alert,
  Button,
  Col,
  Form,
  Row,
  Table,
} from "react-bootstrap";
import {
  createWorkOn,
  getListDepartments,
  getListEmployees,
  getListProjects,
  getListWorkOns,
} from "../service";

const getFullName = (emp, lastNameFirst = false) => {
  if (!emp.empName) return "";
  const { firstName, lastName } = emp.empName;
  return lastNameFirst
    ? `${lastName} ${firstName}`
    : `${firstName} ${lastName}`;
};

const formatVND = (amount) => {
  return Math.floor(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

const Home = () => {
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [workOns, setWorkOns] = useState([]);
  const [projects, setProjects] = useState([]);

  const [error, setError] = useState([]);

  const [selectedDepId, setSelectedDepId] = useState(null);

  // handle accordion toggle
  const [activeAccordion, setActiveAccordion] = useState(null);

  // get employee id
  const [selectedEmpId, setSelectedEmpId] = useState(null);

  // form
  const [formData, setFormData] = useState({
    proId: "",
    workHours: 0,
  });

  // =========================== FETCH DATA ===========================
  const fetchData = async () => {
    const departmentsData = await getListDepartments();
    setDepartments(departmentsData);
  };

  const fetchEmployees = async () => {
    const employeesData = await getListEmployees();
    setEmployees(employeesData);
  };

  const fetchProjects = async () => {
    const projectsData = await getListProjects();
    setProjects(projectsData);
  };

  const fetchWorkOns = async () => {
    const workOnsData = await getListWorkOns();
    setWorkOns(workOnsData);
  };
  // =========================== FETCH DATA ===========================

  const selectedEmployee = employees.find(
    (emp) => parseInt(emp.id) === parseInt(selectedEmpId),
  );

  const calculateSalary = (workHours) => {
    if (!selectedEmpId) return 0;
    const hourly = selectedEmployee.empSalary / 176;
    return hourly * workHours;
  };

  const getProjectName = (projectId) => {
    const project = projects.find(
      (p) => parseInt(p.id) === parseInt(projectId),
    );
    return project ? project.proName : "Unknown Project";
  };

  const getManagerName = (managerId) => {
    const manager = employees.find(
      (emp) => parseInt(emp.id) === parseInt(managerId),
    );
    return manager
      ? manager.empName.firstName + " " + manager.empName.lastName
      : "Unknown";
  };

  const handleViewDepartment = (depId) => {
    setSelectedDepId(depId);
    setActiveAccordion("0"); // Reset the accordion to the first item when a new department is selected
  };

  const handleViewWorkHours = (empId) => {
    setSelectedEmpId(empId);
  };

  const filteredEmployees = selectedDepId
    ? employees.filter((emp) => parseInt(emp.depId) === parseInt(selectedDepId))
    : [];

  const employeeWorkHours = workOns.filter(
    (emp) => parseInt(emp.empId) === parseInt(selectedEmpId),
  );

  // caculate total salary for the selected employee
  const totalSalary = employeeWorkHours
    ? Math.round(
        (selectedEmployee?.empSalary / 176) *
          employeeWorkHours.reduce((total, work) => total + work.workHours, 0),
      )
    : 0;

  const handleAddWorkHours = async (e) => {
    e.preventDefault();
    const validatetionErrors = [];

    if (!formData.proId) {
      validatetionErrors.push("Please select a project.");
    }
    if (!formData.workHours || formData.workHours <= 0) {
      validatetionErrors.push("Work hours must be greater than 0.");
    }

    const isDuplicate = workOns.some(
      (work) =>
        parseInt(work.empId) === parseInt(selectedEmpId) &&
        parseInt(work.proId) === parseInt(formData.proId),
    );

    if (isDuplicate) {
      validatetionErrors.push(
        "This project already exists. Please update work hours instead",
      );
    }

    if (validatetionErrors.length > 0) {
      setError(validatetionErrors);
      return;
    }

    const newWorkOn = await createWorkOn({
      empId: selectedEmpId,
      proId: formData.proId,
      workHours: formData.workHours,
    });

    setWorkOns([...workOns, newWorkOn]);
    setFormData({ proId: "", workHours: 0 });
    setError([]);
  };

  useEffect(() => {
    fetchData();
    fetchEmployees();
    fetchProjects();
    fetchWorkOns();
  }, []);

  console.log("Filtered Employees:", filteredEmployees);

  return (
    <div className="px-3">
      <div className="text-center border-bottom pb-2 mb-4">
        <h1 className="fw-weight">COMPANY MANAGEMENT</h1>
      </div>

      <Row>
        <Col md={4}>
          <h5 className="mb-3">Department List</h5>

          <Table bordered striped>
            <thead>
              <tr>
                <th>DepName</th>
                <th>Manager</th>
                <th>Employees</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((department) => (
                <tr key={department.id}>
                  <td>{department.depName}</td>
                  <td>{getManagerName(department.managerId)}</td>
                  <td>
                    <Button
                      size="sm"
                      variant={
                        parseInt(selectedDepId) === parseInt(department.id)
                          ? "success"
                          : "info"
                      }
                      onClick={() => handleViewDepartment(department.id)}
                    >
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Col>

        <Col md={4}>
          <h5 className="mb-3">Employee List</h5>

          {filteredEmployees.length > 0 ? (
            <Accordion
              activeKey={activeAccordion}
              onSelect={(k) =>
                setActiveAccordion(k === activeAccordion ? null : k)
              }
            >
              {filteredEmployees.map((employee, index) => {
                const title = `#${index + 1}  - ${getFullName(employee)} ${
                  employee.supervisorId === null ? " - Manager" : ""
                }`;

                return (
                  <Accordion.Item
                    key={employee.id || index}
                    eventKey={index.toString()}
                  >
                    <Accordion.Header>{title}</Accordion.Header>
                    <Accordion.Body>
                      <ul>
                        <li>Employee ID: {employee.id}</li>
                        <li>Gender: {employee.empGender}</li>
                        <li>Birthdate: {employee.empBirthdate}</li>
                      </ul>
                      <Button
                        variant="primary"
                        size="sm"
                        className="mb-3"
                        onClick={() => handleViewWorkHours(employee.id)}
                      >
                        View Work Hours
                      </Button>

                      <div
                        style={{
                          width: "100%",
                          height: "1px",
                          backgroundColor: "#ccc",
                        }}
                      />

                      <h6 className="mt-3 fw-bold">Dependent List</h6>
                      <Table bordered striped>
                        <thead>
                          <tr>
                            <th>No.</th>
                            <th>Name</th>
                            <th>Birthdate</th>
                            <th>Relationship</th>
                          </tr>
                        </thead>
                        <tbody>
                          {employee.dependents.map((department, index) => (
                            <tr key={department.id}>
                              <td>{index + 1}</td>
                              <td>{department.fullName}</td>
                              <td>{department.birthDate}</td>
                              <td>{department.relationship}</td>
                            </tr>
                          ))}
                        </tbody>
                      </Table>
                    </Accordion.Body>
                  </Accordion.Item>
                );
              })}
            </Accordion>
          ) : (
            <p>No employees found for this department.</p>
          )}
        </Col>

        <Col md={4}>
          <h5 className="mb-3">Work on projects</h5>

          {!selectedEmpId ? (
            <p>Please select an employee to view their work hours.</p>
          ) : employeeWorkHours.length === 0 ? (
            <p style={{
                color: 'red'
            }}>No work hours</p>
          ) : (
            <>
              <Table bordered striped>
                <thead>
                  <tr>
                    <th>WorkId</th>
                    <th>ProjectName</th>
                    <th>Work Hours</th>
                    <th>Salary (VND)</th>
                  </tr>
                </thead>
                <tbody>
                  {employeeWorkHours.map((work, index) => (
                    <tr key={work.id}>
                      <td>{index + 1}</td>
                      <td>{getProjectName(work.proId)}</td>
                      <td>{work.workHours}</td>
                      <td>{formatVND(calculateSalary(work.workHours))}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              <div
                style={{
                  width: "100%",
                  height: "1px",
                  backgroundColor: "#ccc",
                }}
              />
              <div
                className="  py-2 mb-4 mt-4"
                style={{ backgroundColor: "#0d6efd" }}
              >
                Project Salary:{formatVND(totalSalary)} VND
              </div>

              <div
                style={{
                  width: "100%",
                  height: "1px",
                  backgroundColor: "#ccc",
                }}
              />
            </>
          )}

          {selectedEmpId && (
            <div className="mt-4">
              <h4 className="mb-3">Add new work hours</h4>
              {Array.isArray(error) && error.length > 0 && (
                <Alert
                  variant="danger"
                  onClose={() => setError([])}
                  dismissible
                >
                  <p>Error</p>
                  {error.map((err, index) => {
                    return (
                      <div>
                        <ul>
                          <li key={index}>{err}</li>
                        </ul>
                      </div>
                    );
                  })}
                </Alert>
              )}
              <Form onSubmit={handleAddWorkHours}>
                <Form.Group>
                  <Form.Label>Project name</Form.Label>
                  <Form.Select
                    value={formData.proId}
                    onChange={(e) =>
                      setFormData({ ...formData, proId: e.target.value })
                    }
                  >
                    <option value="">--- Choice a project name ---</option>
                    {projects.map((project) => (
                      <option key={project.id} value={project.id}>
                        {project.proName}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mt-3 mb-3">
                  <Form.Label>Work hours</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="Enter work hours"
                    value={formData.workHours}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        workHours: parseFloat(e.target.value) || 0,
                      })
                    }
                  />
                </Form.Group>

                <Button type="submit" variant="success" className="w-100">
                  Add
                </Button>
              </Form>
            </div>
          )}
        </Col>
      </Row>
    </div>
  );
};

export default Home;
